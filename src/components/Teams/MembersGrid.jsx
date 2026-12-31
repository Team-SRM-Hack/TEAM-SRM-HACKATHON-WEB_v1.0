import { useEffect, useRef, useState } from "react";
import { THEMES } from "./domainThemes";
import fallbackIcon from "../../public/leader.svg";
import Avatar from "./Avatar";
import { Empty, GroupHeading } from "./shared";
import { matches } from "./search";
import { organisers } from "./teamsData";
import styles from "./Teams.module.css";

// What each team does: [short title, one line]. Wording follows the website's Domains section.
const ABOUT = {
  Technical: ["Engineering & Systems", "Build event portals, judging systems and AI prototypes."],
  Creatives: ["Design & Motion", "Craft the visual identity, stage visuals and merch."],
  Content: ["Editorial & Copy", "Write problem statements, launch copy, scripts and docs."],
  "Non-Technical": ["Strategy & Ops", "Coordinate timelines, mentors and execution across domains."],
  Logistics: ["On-Ground Infra", "Manage venues, power, network, check-ins and hospitality."],
  Publicity: ["Reach & Community", "Drive campus outreach, campaigns and registrations."],
  "Social Media": ["Posts & Stories", "Run the club's pages and share what happens at events."],
  Sponsorship: ["Partners & Grants", "Bring in partners to fuel prizes and perks."],
};

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (words[0][0] + last).toUpperCase();
}

function MemberPhoto({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt={`Portrait of ${name}`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSrc(src)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const text = initials(name);
  return (
    <div
      role="img"
      aria-label={name || "Member"}
      className="grid h-full w-full place-items-center bg-gradient-to-br from-[#162d63] via-[#0c1a3d] to-[#050b1f] text-4xl font-bold tracking-wider text-[#cfe4ff]"
    >
      {text || <img src={fallbackIcon} alt="" className="h-14 w-14 invert opacity-80" />}
    </div>
  );
}

function MemberList({ list }) {
  return (
    <ul className="flex flex-wrap justify-center gap-6">
      {list.map((m) => (
        <li
          key={m.id}
          className="group flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-sky-200/15 bg-[#e9eef7] text-center shadow-[0_16px_40px_-14px_rgba(2,7,22,0.9)] transition-transform duration-300 hover:-translate-y-1.5"
        >
          <div className="h-[320px] w-full shrink-0 overflow-hidden bg-[#0a1838]">
            <MemberPhoto name={m.name} src={m.photo} />
          </div>
          <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#2563eb] via-[#65afff] to-[#addcff]" />
          <div className="flex flex-1 flex-col items-center justify-center px-4 py-3.5">
            <span className="text-lg font-bold tracking-tight text-[#071331]">
              {m.name}
            </span>
            <span className="mt-0.5 text-[11px] font-bold tracking-[0.12em] uppercase tabular-nums text-[#1d5fd6]">
              {m.domain} · {m.regNo}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function MembersGrid({ members, query }) {
  const [domain, setDomain] = useState(null);
  const panel = useRef(null);
  const searching = query.trim() !== "";
  const found = members.filter((m) => (!domain || m.domain === domain) && matches(query, m.name, m.domain, m.regNo));
  const heads = organisers.filter((p) => p.domains.includes(domain));

  useEffect(() => {
    if (!domain) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" });
  }, [domain]);

  return (
    <section aria-labelledby="teams-members">
      <GroupHeading id="teams-members" note="Choose a domain to meet its team">Domains</GroupHeading>
      <div role="group" aria-label="Choose a domain" className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Object.entries(THEMES).map(([name]) => (
          <button key={name} type="button" aria-pressed={domain === name} style={{ "--accent": "#65afff" }}
            onClick={() => setDomain(domain === name ? null : name)} className={styles.domain}>
            <span>{name}</span>
            <em className={styles.tag}>{ABOUT[name]?.[0]}</em>
            <small>{members.filter((m) => m.domain === name).length} members</small>
          </button>
        ))}
      </div>

      {domain ? (
        <div key={domain} ref={panel} style={{ "--accent": "#65afff" }} className={styles.panel}>
          <p className={styles.mission}>{ABOUT[domain]?.[1]}</p>
          <h4 className={styles.panelTitle}>{domain} heads</h4>
          {heads.length === 0 && <p className="text-center text-[#9fb0cf]">No head has been announced yet.</p>}
          <ul className="flex flex-wrap justify-center gap-4">
            {heads.map((p) => (
              <li key={p.id} className={styles.head}>
                <Avatar name={p.name} src={p.photo} className="h-28 w-28 text-xl" />
                <span className="mt-3 font-bold">{p.name}</span>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className={styles.stem} />
          <h4 className={styles.panelTitle}>Team members</h4>
          {found.length === 0 && <Empty query={query} />}
          <MemberList list={found} />
        </div>
      ) : (
        searching && (found.length ? <MemberList list={found} /> : <Empty query={query} />)
      )}
    </section>
  );
}
