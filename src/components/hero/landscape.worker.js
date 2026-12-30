// Calculate lighting off the main thread, only when the stage changes size.
function palette() {
  const stops = [
    0x020309, 0x080e20, 0x102149, 0x153878, 0x2055ab, 0x3280e5, 0x67baff,
    0xb5e4ff, 0xffffff,
  ];
  const colors = new Uint32Array(256);
  const bytes = new Uint8ClampedArray(colors.buffer);
  for (let n = 0; n < 256; n++) {
    const t = (n / 255) * (stops.length - 1);
    const i = Math.min(Math.floor(t), stops.length - 2);
    for (let c = 0; c < 3; c++) {
      const a = (stops[i] >> ((2 - c) * 8)) & 255;
      const b = (stops[i + 1] >> ((2 - c) * 8)) & 255;
      bytes[n * 4 + c] = a + (b - a) * (t - i);
    }
    bytes[n * 4 + 3] = 255;
  }
  return colors;
}

// Reproducible, smoothly interpolated noise keeps the peaks in the same
// positions when resizing the window or rotating a phone.
let seed = 7189;
const random = () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const field = Float32Array.from({ length: 65536 }, random);
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y);
  const u = smooth(x - i),
    v = smooth(y - j);
  const a = (j & 255) << 8,
    b = ((j + 1) & 255) << 8;
  const left = i & 255,
    right = (i + 1) & 255;
  return mix(
    mix(field[a + left], field[a + right], u),
    mix(field[b + left], field[b + right], u),
    v,
  );
}
function terrain(x, y) {
  let value = 0;
  for (let weight = 0.5; weight > 0.007; weight *= 0.5) {
    value += noise(x, y) * weight;
    const next = x * 1.74 + y * 1.05;
    y = y * 1.74 - x * 1.05;
    x = next;
  }
  return value;
}

const square = (x) => x * x;
const glow = (x) => 1 / (1 + x * x);
function skyMap(width, height) {
  const pixels = new Uint8ClampedArray(width * height);
  const radius = Math.min(height * 0.198, width * 0.318);
  const center = height * 0.737;
  for (let j = 0; j < height; j++) {
    const y = (j - center) / radius;
    const mist = glow((y - 0.42) * 1.9);
    let dust = 0;
    for (let i = 0; i < width; i++) {
      const x = (i - width * 0.5) / radius;
      const r = Math.sqrt(x * x + y * y);
      const side = Math.abs(x);
      if (i % 2 === 0) dust = terrain(x * 1.7 + 4, y * 3.6 + x * 1.3);
      const grain = random() - 0.5;
      let light = 0.017 + 0.034 * noise(x, y) + 0.08 * dust + grain * 0.022;
      // A faint diagonal dust band and the low atmospheric glow.
      light += 0.33 * square(dust) * glow(1.8 * (y + 0.39 * x + 1.45));
      light += mist * (0.15 + 0.67 * glow(x * 0.67)) * (0.76 + dust * 0.56);
      if (r > 1) {
        const edge = r - 1;
        const cloud = 0.68 + dust * 0.67;
        light += 0.275 * cloud * glow(edge * 1.32);
        if (edge < 0.68) {
          const a = Math.atan2(y, x);
          const haze = terrain(a * 82, edge * 4);
          const strands = noise(a * 480, edge * 7);
          const corona = (0.36 + haze * 0.98 + strands * 0.24) * glow(edge * 7);
          light += 0.215 * corona + 0.18 * glow(edge * 32);
          // Fine concentric threads bend around the edge of the eclipse.
          light +=
            glow(edge * 6) *
            (0.1 * noise(edge * 240, a * 1.5) + 0.08 * noise(edge * 70, a * 2));
        }
      } else {
        light =
          0.009 +
          0.063 * Math.pow(r, 6) +
          0.47 * mist * glow((y - 0.53) * 3) +
          0.017 * dust;
      }

      const delta = r - 1;
      light += 0.78 * glow(delta * 158) + 0.22 * glow(delta * 44);
      light += 0.13 * glow((delta - 0.04) * 290);
      // Curved, foreshortened accretion disk, tilted toward the viewer.
      const plane = y + x * 0.117;
      const axis = 0.23 * glow(x * 0.64);
      const dist = plane - axis;
      if (Math.abs(dist) < 1.3) {
        const spread = 0.048 + 0.048 * side;
        const warp = noise(x * 1.8, dist * 28) * 0.018;
        const streaks = noise(x * 2.7, (dist + warp) * 105);
        const cloud = 0.57 + 0.73 * noise(x * 1.5, dist * 23) + 0.52 * streaks;
        const strength =
          (0.72 + 0.38 * glow((side - 1) * 2)) * (1.12 / (1 + 0.088 * x * x));
        light +=
          strength *
          (0.28 * glow(dist / (spread * 2.8)) +
            0.5 * cloud * glow(dist / spread) +
            0.48 * glow(dist * 114));
        light += 0.14 * strength * glow((dist + 0.09) * 150);
      }
      // Soften the hot core while retaining detail in the bright gas.
      if (light > 0.78)
        light = 0.78 + 0.24 * (1 - 1 / (1 + 5 * (light - 0.78)));
      pixels[j * width + i] = 255 * (light + grain * 0.018);
    }
  }
  return pixels;
}

// Strata run diagonally down the faces. Illumination comes from the
// horizon, so slopes facing inward pick up the rim light.
function mountains(width, height) {
  const pixels = new Uint8ClampedArray(width * height);
  const unit = Math.min(height, width);
  const visibleUntil = new Uint32Array(width).fill(height);
  for (let layer = 4; layer >= 0; layer--) {
    const near = layer === 4;
    const ridge = new Float32Array(width);
    const offset = layer * 37.5;
    for (let i = 0; i < width; i++) {
      const u = i / width;
      const side = Math.abs(u - 0.5) * 2;
      const rock = terrain((i / unit) * 7 + offset, layer * 0.391);
      const rugged = terrain((i / unit) * 54 + offset, 5);
      if (near) {
        const slope = Math.min(
          1,
          Math.pow(Math.max(0, side - 0.065) * 1.95, 1.15),
        );
        ridge[i] =
          height * (0.833 + 0.123 * slope) +
          unit * ((rock - 0.5) * 0.084 + 0.027 * (rugged - 0.5));
      } else {
        const heightAtEdge = [0.596, 0.658, 0.713, 0.79][layer];
        const valley = 0.868 + layer * 0.038;
        const line = mix(valley, heightAtEdge, Math.pow(side, 0.93));
        ridge[i] =
          height * line + unit * ((rock - 0.49) * 0.2 + (rugged - 0.5) * 0.042);
      }
    }
    if (near) {
      const peak = ridge[Math.floor(width / 2)];
      for (let i = 0; i < width; i++) {
        const distance = Math.abs(i - width / 2) / unit;
        ridge[i] += Math.max(0, 1 - distance * 7) * (0.832 * height - peak);
      }
    }
    for (let i = 0; i < width; i++) {
      const x = i / unit,
        side = Math.abs(i / width - 0.5) * 2;
      const inward = i < width * 0.5 ? 1 : -1;
      const first = Math.floor(ridge[i]);
      const slope =
        (inward *
          (ridge[Math.min(i + 3, width - 1)] - ridge[Math.max(i - 3, 0)])) /
        5;
      const end = visibleUntil[i];
      if (first >= end) continue;
      visibleUntil[i] = Math.max(0, first);
      for (let j = visibleUntil[i]; j < end; j++) {
        const d = (j - first) / unit;
        const detail = noise(
          x * 145 + (j / unit) * 94 * inward,
          (j / unit) * 60,
        );
        const stone = terrain(
          x * 38 + offset + (j / unit) * inward * 24 + detail * 0.32,
          (j / unit) * 16,
        );
        const facet = Math.max(0, stone - 0.32 + slope * 0.11 * glow(d * 65));
        const rim = j === first ? 0.12 : 0.038 * glow(d * 127);
        const rough = (random() - 0.5) * 0.055;
        let light;
        if (near) {
          light =
            (0.048 + 0.51 * facet * stone + rim + rough) *
            glow(d * 35) *
            (0.22 + glow(side * 5));
        } else {
          const fog = (0.39 - layer * 0.083) * (0.42 + 0.8 * glow(side * 2.8));
          light =
            fog * (1 + 0.4 * noise(x * 6, (j / unit) * 38)) +
            (0.94 * facet * facet + rim + rough) *
              glow(d * 12) *
              (0.78 - layer * 0.13);
        }
        // Zero is reserved for pixels above the mountain skyline.
        pixels[j * width + i] = Math.max(1, light * 255);
      }
    }
  }
  return pixels;
}
function render(map, colors, transparent) {
  const out = new Uint32Array(map.length);
  for (let i = 0; i < out.length; i++) {
    if (!transparent || map[i]) out[i] = colors[map[i]];
  }
  return out.buffer;
}
// Crossfade two samples of the noise field so the cloud bank loops seamlessly.
function clouds(width, height) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let j = 0; j < height; j++) {
    const v = j / height;
    const edge = Math.sin(v * Math.PI) ** 2;
    for (let i = 0; i < width; i++) {
      const u = i / width;
      const y = v * 5;
      const sample = (x) => terrain(x, y + 1.6 * noise(x * 0.7, y * 0.55));
      const density = mix(sample(u * 9), sample((u - 1) * 9), smooth(u));
      const p = (j * width + i) * 4;
      pixels[p] = 67;
      pixels[p + 1] = 142;
      pixels[p + 2] = 255;
      pixels[p + 3] = Math.max(0, density - 0.37) ** 2 * 1230 * edge;
    }
  }
  return pixels.buffer;
}
const cloudWidth = 768,
  cloudHeight = 256;
let sentClouds = false;
self.onmessage = ({ data }) => {
  const { width, height } = data;
  if (!sentClouds) {
    const mist = clouds(cloudWidth, cloudHeight);
    self.postMessage({ mist, width: cloudWidth, height: cloudHeight }, [mist]);
    sentClouds = true;
  }
  seed = 919;
  const colors = palette();
  const background = render(skyMap(width, height), colors, false);
  const foreground = render(mountains(width, height), colors, true);
  self.postMessage({ width, height, background, foreground }, [
    background,
    foreground,
  ]);
};
