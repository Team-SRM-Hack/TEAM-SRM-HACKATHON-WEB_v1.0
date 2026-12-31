import { Github, Linkedin } from "lucide-react";
import { useState } from "react";
import styles from "./Teams.module.css";
import ProfileDialog from "./ProfileDialog";
import Avatar from "./Avatar";
import { Empty, GroupHeading, Pill } from "./shared";
import { matches } from "./search";

const LINKS = [
  { key: "github", label: "GitHub", Icon: Github },
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin },
];

function ProfileCard({ person, lead, onOpen }) {
  const links = LINKS.filter((link) => person.links?.[link.key]);
  return (
    <li
      data-tilt
      data-glow
      className={`${styles.card} flex w-[calc(50%-0.5rem)] flex-col items-center rounded-2xl border p-3 text-center transition-colors ${
        lead ? "sm:w-60" : "sm:w-52"
      }`}
    >
      <Avatar name={person.name} src={person.photo} className="aspect-square h-auto w-full max-w-40 text-3xl" />
      <h4 className="mt-4 text-lg font-bold">
        <button type="button" aria-haspopup="dialog" onClick={() => onOpen(person)} className={styles.open}>
          {person.name}
        </button>
      </h4>
      <p className={`mb-2 text-sm ${lead ? "text-[#addcff]" : "text-[#9fb0cf]"}`}>{person.designation}</p>
      <Pill>{person.role}</Pill>
      {person.bio && <p className="mt-3 text-sm text-[#b8c6e0]">{person.bio}</p>}
      {links.length > 0 && (
        <div className="relative z-10 mt-3 flex gap-2">
          {links.map(({ key, label, ...link }) => {
            const BrandIcon = link.Icon;
            return (
              <a
                key={key}
                href={person.links[key]}
                target="_blank"
                rel="noreferrer"
                aria-label={`${person.name} on ${label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#aacdfc55] hover:bg-[#c5e5ff] hover:text-[#06122b]"
              >
                <BrandIcon size={18} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}
    </li>
  );
}

// Top to bottom, one tier per row. Reorder this list to change the hierarchy.
const TIERS = ["Vice President", "Joint Vice President", "Secretary", "Joint Secretary"];

function Tier({ title, people, lead, onOpen }) {
  return (
    <div className={styles.tier}>
      <h4 className={styles.tierTitle}>{title}</h4>
      <ul aria-label={title} className="flex flex-wrap justify-center gap-4">
        {people.map((p) => <ProfileCard key={p.id} person={p} lead={lead} onOpen={onOpen} />)}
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
      <GroupHeading id="teams-organisers">Organisers</GroupHeading>
      {tiers.length === 0 && team.length === 0 && <Empty query={query} />}
      {tiers.map((tier) => (
        <Tier key={tier.title} title={tier.people.length > 1 ? tier.title.replace(/y$/, "ie") + "s" : tier.title} people={tier.people} lead onOpen={setSelected} />
      ))}
      <div role="group" aria-label="Filter organisers by domain" className="mb-4 mt-10 flex flex-wrap justify-center gap-2">
        {domains.map((name) => (
          <button key={name} type="button" data-magnet aria-pressed={domain === name} onClick={() => setDomain(name)} className={styles.chip}>
            {name}
          </button>
        ))}
      </div>
      {team.length > 0 && <Tier title="Domain organisers" people={team} onOpen={setSelected} />}
      {selected && <ProfileDialog person={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
