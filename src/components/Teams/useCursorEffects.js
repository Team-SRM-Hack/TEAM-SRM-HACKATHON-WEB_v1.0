import { useEffect } from "react";
import hero from "../hero/HeroSection.module.css";

// Mouse only, and never for people who ask for reduced motion.
const ENABLED = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const COLOURS = ["#ffffff", "#c5e5ff", "#7cc0ff", "#a5b4fc"];
const MAX_SPARKS = 90;

// How far each layer of the hero drifts, in px. Negative moves against the cursor.
const layers = [
  [`.${hero.space}`, -14, -8, "1.06"],
  [`.${hero.stars}`, -30, -18, "1.08"],
  [`.${hero.terrain}`, 22, 0, "1.06"],
  ["[data-hero-text]", 10, 6, ""],
];

function start(section, canvas) {
  const context = canvas.getContext("2d");
  const pointer = { x: 0, y: 0, inside: false, moved: false };
  const drift = { x: 0, y: 0 };
  const sparks = [];
  let tilted = null;
  let magnet = null;
  let frame = 0;
  let last = null;

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  function releaseTilt() {
    for (const name of ["--rx", "--ry", "--dx", "--dy"]) tilted?.style.removeProperty(name);
    tilted = null;
  }

  function releaseMagnet() {
    if (magnet) magnet.style.translate = "";
    magnet = null;
  }

  function hover(target) {
    const nextTilt = target.closest("[data-tilt]");
    if (nextTilt !== tilted) releaseTilt();
    tilted = nextTilt;
    const nextMagnet = target.closest("[data-magnet]");
    if (nextMagnet !== magnet) releaseMagnet();
    magnet = nextMagnet;
  }

  function followElements() {
    if (tilted) {
      const box = tilted.getBoundingClientRect();
      const x = (pointer.x - box.left) / box.width - 0.5;
      const y = (pointer.y - box.top) / box.height - 0.5;
      tilted.style.setProperty("--ry", `${x * 12}deg`);
      tilted.style.setProperty("--rx", `${y * -12}deg`);
      tilted.style.setProperty("--dx", `${x * 10}px`);
      tilted.style.setProperty("--dy", `${y * 10}px`);
    }
    if (magnet) {
      const box = magnet.getBoundingClientRect();
      // Subtract the current offset so the button does not chase itself.
      const [ox = 0, oy = 0] = magnet.style.translate.split(" ").map((v) => parseFloat(v) || 0);
      const x = pointer.x - (box.left - ox + box.width / 2);
      const y = pointer.y - (box.top - oy + box.height / 2);
      magnet.style.translate = `${x * 0.18}px ${y * 0.3}px`;
    }
    for (const card of section.querySelectorAll("[data-glow]")) {
      const box = card.getBoundingClientRect();
      if (box.bottom < -200 || box.top > window.innerHeight + 200) continue;
      card.style.setProperty("--x", `${pointer.x - box.left}px`);
      card.style.setProperty("--y", `${pointer.y - box.top}px`);
    }
    const box = section.getBoundingClientRect();
    section.style.setProperty("--mx", `${pointer.x - box.left}px`);
    section.style.setProperty("--my", `${pointer.y - box.top}px`);
  }

  function moveScenery() {
    const targetX = pointer.inside ? pointer.x / window.innerWidth - 0.5 : 0;
    const targetY = pointer.inside ? pointer.y / window.innerHeight - 0.5 : 0;
    drift.x += (targetX - drift.x) * 0.07;
    drift.y += (targetY - drift.y) * 0.07;
    for (const [selector, x, y, scale] of layers) {
      const layer = section.querySelector(selector);
      if (!layer) continue;
      layer.style.translate = `${drift.x * x}px ${drift.y * y}px`;
      layer.style.scale = scale;
    }
    return Math.abs(targetX - drift.x) + Math.abs(targetY - drift.y) > 0.002;
  }

  function drawSparks() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    context.globalCompositeOperation = "lighter";
    for (let i = sparks.length - 1; i >= 0; i--) {
      const spark = sparks[i];
      spark.life -= 0.025;
      if (spark.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vy += 0.012;
      context.globalAlpha = spark.life;
      context.fillStyle = spark.colour;
      const r = spark.size * spark.life;
      // Four-point star, to match the hero's sky.
      context.beginPath();
      context.moveTo(spark.x, spark.y - r * 2.4);
      context.quadraticCurveTo(spark.x, spark.y, spark.x + r * 2.4, spark.y);
      context.quadraticCurveTo(spark.x, spark.y, spark.x, spark.y + r * 2.4);
      context.quadraticCurveTo(spark.x, spark.y, spark.x - r * 2.4, spark.y);
      context.quadraticCurveTo(spark.x, spark.y, spark.x, spark.y - r * 2.4);
      context.fill();
    }
  }

  function render() {
    frame = 0;
    if (pointer.moved) {
      pointer.moved = false;
      followElements();
    }
    const drifting = moveScenery();
    drawSparks();
    if (drifting || sparks.length) wake();
  }

  function onMove(event) {
    if (event.pointerType !== "mouse") return;
    const travel = last ? Math.hypot(event.clientX - last.x, event.clientY - last.y) : 0;
    last = { x: event.clientX, y: event.clientY };
    Object.assign(pointer, last, { inside: true, moved: true });
    section.dataset.lit = "true";
    hover(event.target);
    const count = Math.min(3, Math.ceil(travel / 14));
    for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
      sparks.push({
        x: event.clientX + (Math.random() - 0.5) * 10,
        y: event.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        size: 1.5 + Math.random() * 2.5,
        life: 0.6 + Math.random() * 0.4,
        colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      });
    }
    wake();
  }

  function onLeave() {
    pointer.inside = false;
    last = null;
    delete section.dataset.lit;
    releaseTilt();
    releaseMagnet();
    wake();
  }

  function onScroll() {
    if (!pointer.inside) return;
    pointer.moved = true;
    wake();
  }

  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    section.removeEventListener("pointermove", onMove);
    section.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
    releaseTilt();
    releaseMagnet();
    delete section.dataset.lit;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const [selector] of layers) {
      const layer = section.querySelector(selector);
      if (layer) layer.style.translate = layer.style.scale = "";
    }
  };
}

export default function useCursorEffects(sectionRef, canvasRef) {
  useEffect(() => {
    const media = window.matchMedia(ENABLED);
    let stop;
    const sync = () => {
      stop?.();
      stop = media.matches ? start(sectionRef.current, canvasRef.current) : undefined;
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop?.();
    };
  }, [sectionRef, canvasRef]);
}
