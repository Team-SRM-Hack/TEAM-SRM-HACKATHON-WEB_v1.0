import { useState } from "react";
import fallbackIcon from "../../public/leader.svg";
import styles from "./Teams.module.css";

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (words[0][0] + last).toUpperCase();
}

export default function Avatar({ name, src, className = "h-12 w-12 text-sm" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const frame = `${styles.corona} shrink-0 overflow-hidden rounded-full border border-[#aacdfc55] bg-gradient-to-br from-[#1d3a75] to-[#0b1430] ${className}`;

  if (src && failedSrc !== src) {
    return (
      <span className={`block ${frame}`}>
        <img
          src={src}
          alt={`Portrait of ${name}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  const text = initials(name);
  return (
    <span
      role="img"
      aria-label={name || "Member"}
      className={`grid place-items-center font-semibold tracking-wide text-[#cfe6ff] ${frame}`}
    >
      {text || <img src={fallbackIcon} alt="" className="h-1/2 w-1/2 invert" />}
    </span>
  );
}
