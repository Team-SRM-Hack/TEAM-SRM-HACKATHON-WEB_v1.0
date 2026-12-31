import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import scrollToSection from "../common/scrollToSection";
import Horizon from "./Horizon";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const root = useRef(null);
  const navigate = useNavigate();
  function move(event) {
    if (event.pointerType !== "mouse") return;
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    root.current.style.setProperty("--x", x * 20 + "px");
    root.current.style.setProperty("--y", y * 10 + "px");
  }
  return (
    <section
      className={styles.hero}
      ref={root}
      onPointerMove={move}
      aria-label="Team SRM Hackathon"
    >
      <Horizon />
      <div className={styles.opening} aria-hidden="true">
        <div />
      </div>
      <div className={styles.intro}>
        <h1>
          <span>Think.</span> <em>Build.</em> <span>Innovate.</span>
        </h1>
        <p>From late night ideas to live demos, we build together at SRM.</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => scrollToSection("about")}>
            Explore the club <ArrowDown />
          </button>
          <button type="button" onClick={() => navigate("/events")}>
            View events <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className={styles.scroll}
          aria-label="Scroll to explore"
        >
          <ArrowDown /> <span>Scroll to explore</span>
        </button>
      </div>
    </section>
  );
}
