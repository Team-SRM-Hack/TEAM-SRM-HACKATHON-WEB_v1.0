import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { useState } from "react";
import fallbackIcon from "../../public/leader.svg";
import ProfileDialog from "./ProfileDialog";
import { Empty, GroupHeading } from "./shared";
import { matches } from "./search";

const LINKS = [
  { key: "github", label: "GitHub", Icon: Github },
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin },
];

function initials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (words[0][0] + last).toUpperCase();
}

function CardPhoto({ name, src }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt={`Portrait of ${name}`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSrc(src)}
        className="h-full w-full object-cover object-top"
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

function ProfileCard({ person, lead, onOpen }) {
  const [flipped, setFlipped] = useState(false);
  const links = LINKS.filter((link) => person.links?.[link.key]);
  const subtitle = lead ? person.designation : person.role;
  const bioText =
    person.bio ||
    `${person.designation} leading ${person.role} at Team SRM Hackathon.`;

  return (
    <li className="group w-full max-w-[320px] [perspective:1200px]">
      <div
        role="button"
        tabIndex={0}
        aria-label={`${person.name}, ${subtitle}. Flip card for details`}
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        className={`relative grid h-[420px] w-full cursor-pointer transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT FACE: 320x320 Photo + Accent Line + Light Info Plate */}
        <div className="col-start-1 row-start-1 flex flex-col overflow-hidden rounded-2xl border border-sky-200/15 bg-[#e9eef7] text-center shadow-[0_16px_40px_-14px_rgba(2,7,22,0.9)] [backface-visibility:hidden]">
          <div className="h-[320px] w-full shrink-0 overflow-hidden bg-[#0a1838]">
            <CardPhoto name={person.name} src={person.photo} />
          </div>

          <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#2563eb] via-[#65afff] to-[#addcff]" />

          <div className="flex flex-1 flex-col items-center justify-center px-4 py-3">
            <h4 className="text-lg font-bold tracking-tight text-[#071331]">
              {person.name}
            </h4>
            <p className="mt-0.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#1d5fd6]">
              {subtitle}
            </p>
          </div>
        </div>

        {/* BACK FACE: Solid Blue Card with Socials & Bio */}
        <div className="col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-300/40 bg-gradient-to-br from-[#2563eb] via-[#1d5fd6] to-[#173a99] p-6 text-left text-white shadow-[0_22px_50px_-14px_rgba(37,99,235,0.65)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {/* Top Row: Circular White Social Buttons + Profile Dialog Trigger */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {links.map(({ key, label, ...link }) => {
                const BrandIcon = link.Icon;
                return (
                  <a
                    key={key}
                    href={person.links[key]}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${person.name} on ${label}`}
                    onClick={(e) => e.stopPropagation()}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#071331] shadow-sm transition-transform hover:scale-110"
                  >
                    <BrandIcon size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(person);
              }}
              aria-label={`Open full profile of ${person.name}`}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#071331]"
            >
              Profile <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>

          {/* Bottom: Name, Role & Bio */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-sky-200">
              {subtitle}
            </p>
            <h4 className="mt-1 text-xl font-bold tracking-tight text-white">
              {person.name}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-sky-50/95">
              {bioText}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

// Top to bottom, one tier per row. Reorder this list to change the hierarchy.
const TIERS = ["Vice President", "Joint Vice President", "Secretary", "Joint Secretary"];

function Tier({ title, people, lead, onOpen }) {
  return (
    <div className="mt-12 first:mt-0">
      <h4 className="mb-5 text-center text-xs font-bold tracking-[0.22em] uppercase text-[#65afff]">
        {title}
      </h4>
      <ul aria-label={title} className="flex flex-wrap justify-center gap-6">
        {people.map((p) => (
          <ProfileCard key={p.id} person={p} lead={lead} onOpen={onOpen} />
        ))}
      </ul>
    </div>
  );
}

export default function OrganisersGrid({ leadership, organisers, query }) {
  const filter = (list) => list.filter((p) => matches(query, p.name, p.designation, p.role));
  const [selected, setSelected] = useState(null);
  const [domain, setDomain] = useState("All");
  const domainsOf = (p) => p.role.split(" · ");
  const domains = ["All", ...new Set(organisers.flatMap(domainsOf))];
  const tiers = TIERS.map((title) => ({
    title,
    people: filter(leadership).filter((p) => p.designation === title),
  })).filter((tier) => tier.people.length > 0);
  const team = filter(organisers).filter((p) => domain === "All" || domainsOf(p).includes(domain));

  return (
    <section aria-labelledby="teams-organisers">
      <GroupHeading id="teams-organisers">Core Team</GroupHeading>
      {tiers.length === 0 && team.length === 0 && <Empty query={query} />}

      <div className="mt-8 space-y-12">
        {tiers.map((tier) => (
          <Tier
            key={tier.title}
            title={tier.people.length > 1 ? tier.title.replace(/y$/, "ie") + "s" : tier.title}
            people={tier.people}
            lead
            onOpen={setSelected}
          />
        ))}
      </div>

      {/* Pill Filter Bar matching reference */}
      <div className="mb-8 mt-14 flex justify-center">
        <div
          role="group"
          aria-label="Filter organisers by domain"
          className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-sky-200/15 bg-[#090f24] p-1.5 shadow-[0_10px_30px_rgba(2,7,22,0.7)]"
        >
          {domains.map((name) => {
            const active = domain === name;
            return (
              <button
                key={name}
                type="button"
                data-magnet
                aria-pressed={active}
                onClick={() => setDomain(name)}
                className={`rounded-full px-5 py-2 text-[11px] font-bold tracking-[0.1em] uppercase transition-all sm:text-xs ${
                  active
                    ? "bg-[#3884ff] text-white shadow-[0_0_20px_rgba(56,132,255,0.55)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      {team.length > 0 && <Tier title="Domain organisers" people={team} onOpen={setSelected} />}
      {selected && <ProfileDialog person={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
