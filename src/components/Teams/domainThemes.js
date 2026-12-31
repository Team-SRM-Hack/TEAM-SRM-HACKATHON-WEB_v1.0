/* One colour and one canvas scene per domain. draw(ctx, width, height, seconds, colour) */
const TAU = Math.PI * 2;
const r = (i, n = 1) => (((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1) + 1) % 1;
const many = (n, fn) => { for (let i = 0; i < n; i++) fn(i); };
const dot = (c, x, y, s) => { c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); };
const line = (c, ...p) => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.stroke(); };
const text = (c, s, x, y, size) => { c.font = `${size}px monospace`; c.fillText(s, x, y); };

export const THEMES = {
  Technical: { color: "#4ade80", draw(c, w, h, t) {
    many(Math.ceil(w / 14), (i) => {
      const head = (t * (30 + r(i) * 60) + r(i, 2) * 300) % (h + 90);
      many(7, (k) => {
        c.globalAlpha = 0.8 - k * 0.11;
        text(c, "01<>{};/"[Math.floor(r(i * 9 + k, Math.floor(t * 4)) * 8)], i * 14, head - k * 13, 12);
      });
    });
  } },
  Creatives: { color: "#f472b6", draw(c, w, h, t) {
    const hues = ["#f472b6", "#a78bfa", "#fbbf24", "#22d3ee"];
    c.globalCompositeOperation = "lighter";
    hues.forEach((hue, i) => {
      const x = w * (0.5 + 0.38 * Math.sin(t * (0.5 + i * 0.13) + i * 2));
      const y = h * (0.5 + 0.38 * Math.cos(t * (0.7 + i * 0.09) + i));
      const g = c.createRadialGradient(x, y, 0, x, y, h * 0.7);
      g.addColorStop(0, `${hue}99`); g.addColorStop(1, `${hue}00`);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });
  } },
  Content: { color: "#fbbf24", draw(c, w, h, t) {
    many(26, (i) => {
      const y = h + 20 - ((t * (12 + r(i) * 22) + r(i, 2) * h) % (h + 40));
      c.save();
      c.translate(r(i, 3) * w + Math.sin(t + i) * 12, y);
      c.rotate(Math.sin(t * 0.8 + i) * 0.5);
      c.globalAlpha = 0.25 + r(i, 4) * 0.6;
      text(c, "Aa“”¶&?!gQ"[i % 10], 0, 0, 14 + r(i, 5) * 22);
      c.restore();
    });
  } },
  "Non-Technical": { color: "#22d3ee", draw(c, w, h, t) {
    const p = [];
    many(22, (i) => p.push([w * (0.5 + 0.48 * Math.sin(t * (0.15 + r(i) * 0.3) + r(i, 2) * 9)), h * (0.5 + 0.46 * Math.cos(t * (0.2 + r(i, 3) * 0.3) + r(i, 4) * 9))]));
    p.forEach((a, i) => {
      p.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < 80) { c.globalAlpha = 1 - d / 80; line(c, ...a, ...b); }
      });
      c.globalAlpha = 1; dot(c, ...a, 2.5);
    });
  } },
  Logistics: { color: "#fb923c", draw(c, w, h, t) {
    many(5, (i) => {
      const y = ((i + 0.6) * h) / 5.2;
      c.globalAlpha = 0.3; c.setLineDash([8, 8]); c.lineDashOffset = -t * 30 * (i % 2 ? -1 : 1);
      line(c, 0, y, w, y); c.setLineDash([]);
      many(2, (k) => {
        const u = (t * (0.08 + r(i) * 0.1) + k * 0.5 + r(i, 2)) % 1;
        const x = (i % 2 ? 1 - u : u) * (w + 40) - 20;
        c.globalAlpha = 0.9; c.fillRect(x - 8, y - 6, 16, 12);
        c.globalAlpha = 0.35; c.fillRect(x + (i % 2 ? 10 : -34), y - 1, 24, 2);
      });
    });
  } },
  Publicity: { color: "#f87171", draw(c, w, h, t) {
    const x = w * 0.78, y = h * 0.5;
    many(6, (i) => {
      const u = (t * 0.25 + i / 6) % 1;
      c.globalAlpha = 1 - u; c.lineWidth = 2;
      c.beginPath(); c.arc(x, y, u * w * 0.8, 0, TAU); c.stroke();
    });
    c.globalAlpha = 0.25; c.beginPath(); c.moveTo(x, y); c.arc(x, y, h, t * 1.6, t * 1.6 + 0.6); c.fill();
    c.globalAlpha = 1; dot(c, x, y, 6 + Math.sin(t * 5) * 2);
  } },
  "Social Media": { color: "#c084fc", draw(c, w, h, t) {
    many(24, (i) => {
      const u = (t * (0.1 + r(i) * 0.15) + r(i, 2)) % 1;
      c.globalAlpha = Math.sin(u * Math.PI);
      text(c, ["♥", "#", "@", "★"][i % 4], r(i, 3) * w + Math.sin(u * 9 + i) * 16, h * (1.1 - u * 1.2), (12 + r(i, 4) * 16) * (0.6 + u * 0.6));
    });
  } },
  Sponsorship: { color: "#fde047", draw(c, w, h, t) {
    many(34, (i) => {
      const x = r(i) * w, y = (r(i, 2) * h + t * 8 * r(i, 3)) % h;
      const s = Math.max(0, Math.sin(t * (1 + r(i, 4) * 2) + i * 3)) * (3 + r(i, 5) * 8);
      c.globalAlpha = 0.85;
      c.beginPath(); c.moveTo(x, y - s);
      [[x + s, y], [x, y + s], [x - s, y], [x, y - s]].forEach(([a, b]) => c.quadraticCurveTo(x, y, a, b));
      c.fill();
    });
  } },
};
