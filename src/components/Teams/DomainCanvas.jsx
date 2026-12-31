import { useEffect, useRef } from "react";
import { THEMES } from "./domainThemes";
import styles from "./Teams.module.css";

export default function DomainCanvas({ domain }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const { color, draw } = THEMES[domain];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;

    function paint(ms) {
      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = color;
      draw(ctx, w, h, ms / 1000);
      ctx.restore();
      if (visible && !still) frame = requestAnimationFrame(paint);
    }

    // Animate only while on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(paint);
    });
    watcher.observe(canvas);
    return () => { watcher.disconnect(); cancelAnimationFrame(frame); };
  }, [domain]);

  return <canvas ref={ref} aria-hidden="true" className={styles.scene} />;
}
