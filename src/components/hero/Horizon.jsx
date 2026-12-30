import { useEffect, useRef } from "react";
import styles from "./HeroSection.module.css";

function draw(canvas, width, height, buffer) {
  canvas.width = width;
  canvas.height = height;
  canvas
    .getContext("2d")
    .putImageData(
      new ImageData(new Uint8ClampedArray(buffer), width, height),
      0,
      0,
    );
}

// A small, static star layer is translated independently of the eclipse.
function stars(canvas, width, height) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  let seed = 321;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < (width * height) / 670; i++) {
    const x = rand() * width,
      y = rand() * height;
    const size = rand() ** 6 * 1.25 + 0.32;
    ctx.fillStyle = rand() > 0.4 ? "#e8f5ff" : "#99bcff";
    ctx.globalAlpha = 0.18 + rand() * 0.7;
    ctx.fillRect(x, y, size, size);
    if (size > 1.48 && rand() > 0.57) {
      const flare = ctx.createRadialGradient(x, y, 0, x, y, 9);
      flare.addColorStop(0, "white");
      flare.addColorStop(0.22, "#85beff60");
      flare.addColorStop(1, "#5c8dff00");
      ctx.fillStyle = flare;
      ctx.fillRect(x - 9, y - 9, 18, 18);
      ctx.fillStyle = "#c8eaff";
      ctx.fillRect(x - 4, y, 8, 0.65);
      ctx.fillRect(x, y - 4, 0.65, 8);
    }
  }
}

function Explorer() {
  return (
    <svg viewBox="0 0 72 118" className={styles.explorer} fill="currentColor">
      <path d="M27 20Q22 18 23 10Q23 1 32 1Q41 0 41 12L39 19L44 23L50 26L54 42L55 55L54 68L51 71L48 68L49 57L45 42L44 58L46 69L43 71L44 89L48 109L54 114V117H40L36 99L34 88L32 76L26 93L23 108L22 116H8L10 113L15 110L18 90L20 69L17 68L20 52L19 39L16 54L15 64L17 68L13 71L10 67L10 51L12 39L15 26L23 22Z" />
      <path d="M23 23L19 20L21 17L29 18L39 17L45 20L43 25L26 30Z" />
      <path
        d="M14 33Q9 46 11 65M19 24L25 21M24 14Q22 3 30 2M45 25Q51 26 52 41"
        stroke="var(--gleam)"
        strokeWidth="1.4"
        fill="none"
      />
      <path d="M26 30Q34 33 39 29L43 50L39 57L23 56L20 49Z" fill="#070e1d" />
      <path
        d="M21 51L22 34L25 31M39 31L42 50"
        stroke="#263556"
        strokeWidth="1"
        fill="none"
      />
      <path
        className={styles.scarf}
        d="M42 19C53 20 57 12 72 17C58 15 57 26 42 24Z"
      />
    </svg>
  );
}

export default function Horizon() {
  const scene = useRef(null);
  const sky = useRef(null);
  const land = useRef(null);
  const dust = useRef(null);
  const veil = useRef(null);

  useEffect(() => {
    const root = scene.current;
    if (!window.Worker) return;
    const engine = new Worker(
      new URL("./landscape.worker.js", import.meta.url),
      { type: "module" },
    );

    let timer;
    let lastWidth = 0,
      lastHeight = 0;
    function paint() {
      const w = root.clientWidth,
        h = root.clientHeight;
      if (!w || !h) return;
      const scale = Math.min(
        window.devicePixelRatio || 1,
        1.75,
        1850 / w,
        1120 / h,
      );
      const width = Math.round(w * scale),
        height = Math.round(h * scale);
      if (lastWidth === width && lastHeight === height) return;
      stars(dust.current, width, height);
      lastWidth = width;
      lastHeight = height;
      engine.postMessage({ width, height });
    }
    engine.onmessage = ({ data }) => {
      const { width, height, background, foreground } = data;
      if (data.mist) {
        // Paint the same tile twice. Only its transform changes during playback.
        const clouds = veil.current;
        clouds.width = width * 2;
        clouds.height = height;
        const context = clouds.getContext("2d");
        const tile = new ImageData(
          new Uint8ClampedArray(data.mist),
          width,
          height,
        );
        context.putImageData(tile, 0, 0);
        context.putImageData(tile, width, 0);
        return;
      }
      if (width !== lastWidth || height !== lastHeight) return;
      draw(sky.current, width, height, background);
      draw(land.current, width, height, foreground);
      root.dataset.ready = "true";
    };
    const observer = new ResizeObserver(() => {
      if (root.clientWidth === 0) return;
      clearTimeout(timer);
      timer = setTimeout(paint, 160);
    });
    observer.observe(root);
    const visibility = new IntersectionObserver(([entry]) => {
      root.dataset.offscreen = String(!entry.isIntersecting);
    });
    visibility.observe(root);
    paint();
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      visibility.disconnect();

      engine.terminate();
    };
  }, []);
  return (
    <div className={styles.horizon} ref={scene} aria-hidden="true">
      <div className={styles.space}>
        <canvas className={styles.sky} ref={sky} />
        <div className={styles.atmosphere}>
          <canvas ref={veil} />
        </div>
        <div className={styles.corona} />
        <div className={styles.glow} />
      </div>
      <canvas className={styles.stars} ref={dust} />
      <div className={styles.meteor} />
      <div className={styles.second} />
      <div className={styles.terrain}>
        <canvas ref={land} />
        <Explorer />
      </div>
      <div className={styles.sparks}>
        {Array.from({ length: 36 }, (_, index) => (
          <i
            key={index}
            style={{
              left: ((index * 31) % 100) + "%",
              bottom: ((index * 13) % 18) + "%",
              animationDelay: -(index * 1.23) + "s",
              animationDuration: 6 + (index % 7) + "s",
              scale: 0.45 + (index % 5) * 0.21,
            }}
          />
        ))}
      </div>
    </div>
  );
}
