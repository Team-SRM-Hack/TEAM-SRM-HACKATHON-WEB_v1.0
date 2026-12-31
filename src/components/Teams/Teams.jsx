import { useEffect, useRef, useState } from "react";
import { ArrowUp, LayoutGrid, Search, Trophy, Users } from "lucide-react";
import useCursorEffects from "./useCursorEffects";
import FaceStrip from "./FaceStrip";
import LeaderboardTab from "./LeaderboardTab";
import OrganisersGrid from "./OrganisersGrid";
import MembersGrid from "./MembersGrid";
import CoreIntro from "./CoreIntro";
import Horizon from "../hero/Horizon";
import logo from "./logo.png";
import * as data from "./teamsData";
import styles from "./Teams.module.css";

const VIEWS = [
  { id: "organisers", label: "Organisers", Icon: Users },
  { id: "members", label: "Domains", Icon: LayoutGrid },
  { id: "leaderboard", label: "Leaderboard", Icon: Trophy },
];

export default function Teams({ defaultView = "organisers" }) {
  const [view, setView] = useState(defaultView);
  const [query, setQuery] = useState("");
  const tabs = useRef([]);
  const section = useRef(null);
  const trail = useRef(null);
  useCursorEffects(section, trail);

  // Same mouse parallax as the landing page: stars and mountains move against each other.
  function movePointer(event) {
    if (event.pointerType !== "mouse") return;
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    section.current.style.setProperty("--x", `${x * 20}px`);
    section.current.style.setProperty("--y", `${y * 10}px`);
  }
  // A search looks through every view; otherwise only the chosen one is shown.
  const show = (id) => query.trim() !== "" || view === id;

  // The icon bar appears only while this section fills the middle of the screen.
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setDocked(entry.isIntersecting), {
      rootMargin: "-50% 0px -45% 0px",
    });
    watcher.observe(section.current);
    return () => watcher.disconnect();
  }, []);

  function jump(id) {
    if (id) {
      setView(id);
      setQuery("");
    }
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const target = () => (id ? section.current.querySelector("#teams-panel") : section.current);
    requestAnimationFrame(() => target().scrollIntoView({ behavior, block: "start" }));
  }

  function onKeyDown(event, index) {
    const next = {
      ArrowRight: (index + 1) % VIEWS.length,
      ArrowLeft: (index - 1 + VIEWS.length) % VIEWS.length,
      Home: 0,
      End: VIEWS.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setView(VIEWS[next].id);
    tabs.current[next].focus();
  }

  return (
    <section ref={section} onPointerMove={movePointer} id="teams" aria-labelledby="teams-title" className={`${styles.section} px-4 py-24 sm:px-6`}>
      <CoreIntro people={data.leadership} target={section} />
      <div className={styles.sky}><div><Horizon /></div></div>
      <canvas ref={trail} aria-hidden="true" className={styles.trail} />
      {docked && (
        <nav aria-label="Jump to" className={styles.dock}>
          {VIEWS.map((item) => (
            <button key={item.id} type="button" aria-current={view === item.id ? "true" : undefined} onClick={() => jump(item.id)}>
              <item.Icon size={20} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
          <button type="button" onClick={() => jump()}>
            <ArrowUp size={20} aria-hidden="true" />
            <span>Top</span>
          </button>
        </nav>
      )}
      <div className={`${styles.content} mx-auto max-w-6xl`}>
        <header className={styles.hero}>
          <div className={styles.heroText} data-hero-text>
          <img src={logo} alt="Team SRM Hackathon logo" className={styles.brand} />
          <h2 id="teams-title" className={styles.title}>
            Meet the <em>builders.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#c3d3ee]">
            The people who run the club, build with it and make its leaderboard.
          </p>
          </div>
        </header>

        <div className={styles.veil}>

        <dl className={styles.stats}>
          {[
            ["Organisers", data.leadership.length + data.organisers.length],
            ["Members", data.members.length],
            ["Domains", new Set(data.members.map((m) => m.domain)).size],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <FaceStrip people={[...data.leadership, ...data.organisers]} />

        <div role="tablist" aria-label="Team views" className="rounded-[2rem] border border-[#aacdfc29] bg-[#0a1230aa] p-1.5 backdrop-blur mx-auto mb-4 grid max-w-xl grid-cols-3 gap-2 sm:grid-cols-3">
          {VIEWS.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => { tabs.current[index] = node; }}
              type="button"
              data-magnet
              role="tab"
              id={`teams-tab-${item.id}`}
              aria-selected={view === item.id}
              aria-controls="teams-panel"
              tabIndex={view === item.id ? 0 : -1}
              onClick={() => setView(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className="min-h-[44px] rounded-full text-sm font-semibold transition-colors hover:bg-[#a1ccff1f] aria-selected:shadow-[0_0_24px_#7cc0ff88] aria-selected:bg-[#c5e5ff] aria-selected:hover:bg-[#c5e5ff] aria-selected:text-[#06122b]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="relative mx-auto mb-12 block max-w-xl">
          <span className="sr-only">Search by name, domain or role</span>
          <Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9fb0cf]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, domain or role"
            className="h-12 w-full rounded-full border border-[#aacdfc44] bg-[#0a1230] pl-11 pr-4 text-base text-white placeholder:text-[#7f90b3]"
          />
        </label>

        <div role="tabpanel" id="teams-panel" aria-labelledby={`teams-tab-${view}`} tabIndex={0} className="space-y-16">
          {show("organisers") && (
            <OrganisersGrid leadership={data.leadership} organisers={data.organisers} query={query} />
          )}
          {show("members") && <MembersGrid members={data.members} query={query} />}
          {show("leaderboard") && (
            <LeaderboardTab
              announced={data.announcedBoard}
              query={query}
            />
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
