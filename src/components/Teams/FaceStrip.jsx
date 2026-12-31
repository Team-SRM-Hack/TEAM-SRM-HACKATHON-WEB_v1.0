import { useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./Teams.module.css";

export default function FaceStrip({ people }) {
  const [paused, setPaused] = useState(false);
  const faces = people.filter((p) => p.photo);
  const Icon = paused ? Play : Pause;
  if (faces.length === 0) return null;
  return (
    <div className="relative mb-10">
      <div className={styles.strip} aria-hidden="true">
        <ul className={styles.track} data-paused={paused}>
          {[...faces, ...faces].map((p, i) => (
            <li key={i} data-tilt data-glow>
              <img src={p.photo} alt="" />
              <span>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className={styles.pause}>
        <Icon size={14} aria-hidden="true" /> {paused ? "Play photos" : "Pause photos"}
      </button>
    </div>
  );
}
