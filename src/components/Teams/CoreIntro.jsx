import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Horizon from "../hero/Horizon";
import logo from "./logo.png";
import styles from "./CoreIntro.module.css";

const EASE = [0.22, 1, 0.36, 1];
const INTRO_DURATION_MS = 4500;

/* Plays once when the Teams section first comes into view:
   cinematic Horizon + "Meet the builders." intro sequence. */
export default function CoreIntro({ target }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        setOpen(true);
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    watcher.observe(target.current);
    return () => watcher.disconnect();
  }, [target]);

  useEffect(() => {
    if (!open) return undefined;
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    if (reduceMotion) return undefined;
    const timer = setTimeout(() => {
      if (dialog.current?.open) dialog.current.close();
    }, INTRO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [open, reduceMotion]);

  if (!open) return null;

  return (
    <dialog
      ref={dialog}
      aria-label="Meet the builders intro"
      className={styles.stage}
      onClose={() => setOpen(false)}
    >
      <div className={styles.scene} aria-hidden="true">
        <Horizon />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
        <Motion.img
          src={logo}
          alt="Team SRM Hackathon logo"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="h-20 w-auto drop-shadow-[0_0_24px_rgba(26,155,255,0.7)] sm:h-24"
        />

        <Motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-[#071331]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#addcff] backdrop-blur-md"
        >
          <Sparkles size={13} className="text-[#65afff]" aria-hidden="true" />
          2026–2027 Core &amp; Community
        </Motion.p>

        <Motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6, ease: EASE }}
          style={{ fontFamily: "HeroSpace, Arial, sans-serif" }}
          className="mt-5 text-[clamp(2.75rem,8vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white"
        >
          Meet the{" "}
          <em className="font-['Georgia',serif] font-normal italic text-[#addcff]">
            builders.
          </em>
        </Motion.h2>

        <Motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.95, ease: EASE }}
          className="mt-4 max-w-xl text-base leading-relaxed text-[#c3d3ee] sm:text-lg"
        >
          The engineers, designers, and organisers turning late-night ideas
          into live hackathon demos at SRM.
        </Motion.p>

        {/* Video-style progress bar + Skip / Enter button */}
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2, ease: EASE }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current.close()}
            className="inline-flex items-center gap-2 rounded-full bg-[#3884ff] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,132,255,0.5)] transition hover:bg-[#4d93ff]"
          >
            Enter the team <ArrowRight size={15} aria-hidden="true" />
          </button>

          {!reduceMotion && (
            <div className="h-1 w-40 overflow-hidden rounded-full bg-white/15">
              <Motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTRO_DURATION_MS / 1000, ease: "linear" }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#65afff] to-[#addcff]"
              />
            </div>
          )}
        </Motion.div>
      </div>
    </dialog>
  );
}
