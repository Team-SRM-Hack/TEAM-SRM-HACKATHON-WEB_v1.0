import { useEffect, useRef, useState } from "react";
import DomainCanvas from "./DomainCanvas";
import { THEMES } from "./domainThemes";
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

const delay = (seconds) => ({ animationDelay: `${seconds}s` });

function MemberList({ list, start }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((m, i) => (
        <li key={m.id} style={{ "--accent": THEMES[m.domain].color, ...delay(start + i * 0.07) }} className={styles.row}>
          <span className="font-bold">{m.name}</span>
          <span className="text-sm tabular-nums text-[#b8c6e0]">{m.regNo}</span>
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
        {Object.entries(THEMES).map(([name, theme]) => (
          <button key={name} type="button" aria-pressed={domain === name} style={{ "--accent": theme.color }}
            onClick={() => setDomain(domain === name ? null : name)} className={styles.domain}>
            <DomainCanvas domain={name} />
            <span>{name}</span>
            <em className={styles.tag}>{ABOUT[name]?.[0]}</em>
            <small>{members.filter((m) => m.domain === name).length} members</small>
          </button>
        ))}
      </div>

      {domain ? (
        <div key={domain} ref={panel} data-theme={domain} style={{ "--accent": THEMES[domain].color }} className={styles.panel}>
          <div className={styles.ambient}><DomainCanvas domain={domain} /></div>
          <p className={styles.mission}>{ABOUT[domain]?.[1]}</p>
          <h4 className={styles.panelTitle}>{domain} heads</h4>
          {heads.length === 0 && <p className="text-center text-[#9fb0cf]">No head has been announced yet.</p>}
          <ul className="flex flex-wrap justify-center gap-4">
            {heads.map((p, i) => (
              <li key={p.id} style={delay(0.2 + i * 0.15)} className={styles.head}>
                <Avatar name={p.name} src={p.photo} className="h-28 w-28 text-xl" />
                <span className="mt-3 font-bold">{p.name}</span>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className={styles.stem} />
          <h4 className={styles.panelTitle}>Team members</h4>
          {found.length === 0 && <Empty query={query} />}
          <MemberList list={found} start={1} />
        </div>
      ) : (
        searching && (found.length ? <MemberList list={found} start={0} /> : <Empty query={query} />)
      )}
    </section>
  );
}
