import { useEffect, useRef, useState } from "react";
import Horizon from "../hero/Horizon";
import logo from "./logo.png";
import Avatar from "./Avatar";
import styles from "./CoreIntro.module.css";

/* Plays once, when the Teams section first comes into view (scroll or nav click):
   title card, then each head in the spotlight, then all of them together. */
export default function CoreIntro({ people, target }) {
  const [step, setStep] = useState(null); // null = closed, 0 = title, 1..n = a head, n+1 = everyone
  const dialog = useRef(null);
  const last = people.length + 1;

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setStep(still ? last : 0);
    }, { rootMargin: "0px 0px -40% 0px" });
    watcher.observe(target.current);
    return () => watcher.disconnect();
  }, [target, last]);

  useEffect(() => {
    if (step === null) return;
    if (!dialog.current.open) dialog.current.showModal();
    if (step >= last) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 4800 : 2000);
    return () => clearTimeout(timer);
  }, [step, last]);

  if (step === null) return null;
  const head = people[step - 1];

  return (
    <dialog ref={dialog} aria-label="Meet the core team" className={styles.stage} onClose={() => setStep(null)}>
      <div className={styles.scene} aria-hidden="true"><Horizon /></div>
      {step === 0 && (
        <h2 className={styles.title}>
          <img src={logo} alt="" className={styles.logo} />
          <span className={styles.years}>2026–2027</span>
          <span className={styles.club}>TEAM SRM HACKATHON</span>
          <span className={styles.behind}>Meet the builders, the people behind the core team.</span>
          <span className={styles.line}>They turn late night ideas into live demos.</span>
        </h2>
      )}
      {head && (
        <figure key={head.id} className={styles.spot}>
          <div className={styles.ring}><Avatar name={head.name} src={head.photo} className="h-56 w-56 text-4xl" /></div>
          <figcaption>
            <strong>{head.name}</strong>
            <span>{head.designation}</span>
          </figcaption>
        </figure>
      )}
      {step === last && (
        <ul className={styles.all}>
          {people.map((p, i) => (
            <li key={p.id} style={{ animationDelay: `${i * 0.12}s` }}>
              <Avatar name={p.name} src={p.photo} className="h-24 w-24 text-lg" />
              <strong>{p.name}</strong>
              <span>{p.designation}</span>
            </li>
          ))}
        </ul>
      )}
      <button type="button" autoFocus onClick={() => dialog.current.close()} className={styles.skip}>
        {step === last ? "Enter the team page" : "Skip intro"}
      </button>
    </dialog>
  );
}
