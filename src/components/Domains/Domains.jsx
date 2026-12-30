import { useRef, useState } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Compass,
  FileText,
  Handshake,
  Megaphone,
  Palette,
  Pause,
  Play,
  Truck,
  Wallet,
} from "lucide-react";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap";

const domains = [
  {
    id: "tech",
    index: "01",
    cmd: "npx build --tech",
    title: "Tech",
    role: "Engineering & Systems",
    icon: Code2,
    desc: "Build full-stack event portals, judging systems, and AI prototypes.",
    tags: ["Full-Stack", "AI / ML", "DevOps"],
  },
  {
    id: "creatives",
    index: "02",
    cmd: "npm run design:brand",
    title: "Creatives",
    role: "Design & Motion",
    icon: Palette,
    desc: "Craft the visual identity, UI/UX systems, stage visuals, and merch.",
    tags: ["UI / UX", "Motion", "Branding"],
  },
  {
    id: "content",
    index: "03",
    cmd: "cat README.md",
    title: "Content",
    role: "Editorial & Copy",
    icon: FileText,
    desc: "Write problem statements, launch copy, scripts, and technical docs.",
    tags: ["Copywriting", "Prompts", "Docs"],
  },
  {
    id: "non-tech",
    index: "04",
    cmd: "git flow init",
    title: "Non-Tech",
    role: "Strategy & Ops",
    icon: Compass,
    desc: "Coordinate timelines, mentors, and cross-domain hackathon execution.",
    tags: ["Strategy", "Agile", "Mentors"],
  },
  {
    id: "sponsorship",
    index: "05",
    cmd: "curl /api/partners",
    title: "Sponsorship",
    role: "Partners & Grants",
    icon: Handshake,
    desc: "Partner with tech companies and startups to fuel prizes and perks.",
    tags: ["Outreach", "Decks", "Grants"],
  },
  {
    id: "logistics",
    index: "06",
    cmd: "sh deploy-venue.sh",
    title: "Logistics",
    role: "On-Ground Infra",
    icon: Truck,
    desc: "Manage venues, power/network grids, check-ins, and 24h hospitality.",
    tags: ["Venues", "Hardware", "24h Ops"],
  },
  {
    id: "publicity",
    index: "07",
    cmd: "emit --broadcast",
    title: "Publicity",
    role: "Reach & Community",
    icon: Megaphone,
    desc: "Drive campus outreach, developer campaigns, and registration spikes.",
    tags: ["Campaigns", "Social", "Growth"],
  },
  {
    id: "finance",
    index: "08",
    cmd: "SELECT * FROM budget",
    title: "Finance",
    role: "Treasury & Budgets",
    icon: Wallet,
    desc: "Plan budgets, track expenses, and handle transparent prize payouts.",
    tags: ["Budgeting", "Audits", "Payouts"],
  },
];

const accentText =
  "font-['Georgia',_'Times_New_Roman',_serif] font-normal italic tracking-[-0.06em] text-[#addcff]";

const gradientWord =
  "bg-gradient-to-b from-white from-25% to-[#dbe6ff] bg-clip-text text-transparent";

const EASE_FLUID = [0.22, 1, 0.36, 1];

function trackPointer(event) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

function MaskedWords({ text, accentLast = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span ref={ref} className="inline-block">
      {words.map((word, idx) => {
        const isAccent = accentLast > 0 && idx >= words.length - accentLast;
        return (
          <span
            key={`${word}-${idx}`}
            className="mr-[0.25em] inline-block overflow-hidden align-bottom"
          >
            <Motion.span
              className={`inline-block pr-[0.06em] ${isAccent ? accentText : gradientWord}`}
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              animate={
                reduceMotion || inView
                  ? { y: "0%", opacity: 1 }
                  : { y: "100%", opacity: 0 }
              }
              transition={{
                duration: 0.65,
                delay: idx * 0.055,
                ease: EASE_FLUID,
              }}
            >
              {word}
            </Motion.span>
          </span>
        );
      })}
    </span>
  );
}

function DomainCard({ domain }) {
  const Icon = domain.icon;

  return (
    <article
      onPointerMove={trackPointer}
      className="group relative flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-sky-200/15 bg-gradient-to-br from-[#09183c] via-[#071331] to-[#040b1f] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300/55 hover:shadow-[0_20px_50px_-15px_rgba(56,132,255,0.4)] sm:w-[340px]"
    >
      {/* Pointer-follow glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,50%),rgba(96,165,250,0.22),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top specular hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative">
        {/* Top Row: Icon + Index */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/25 bg-[#040b1f] text-sky-300 transition-colors group-hover:border-sky-300/50 group-hover:text-[#cfe4ff]">
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2">
            <span className="font-['JetBrains_Mono'] text-[11px] text-sky-300/60">
              {domain.index} / 08
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a9d4ff]"
            />
          </div>
        </div>

        {/* Title & Role */}
        <h3 className="mt-5 text-[clamp(1.35rem,1.9vw,1.65rem)] font-bold tracking-tight text-white">
          {domain.title}
        </h3>
        <p className={`text-base ${accentText}`}>{domain.role}</p>

        {/* CLI Command */}
        <div className="mt-4 rounded-xl border border-sky-200/10 bg-[#020716]/80 px-3 py-2 font-['JetBrains_Mono'] text-[11px] text-[#a9d4ff]">
          <span className="text-sky-400">$</span> {domain.cmd}
        </div>

        {/* Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
          {domain.desc}
        </p>
      </div>

      {/* Bottom Tags */}
      <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-sky-200/10 pt-4">
        {domain.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-sky-300/[0.08] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-sky-100/85"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function Domains() {
  const reduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const track = [...domains, ...domains];

  return (
    <section
      onPointerMove={trackPointer}
      aria-labelledby="domains-heading"
      className="relative overflow-hidden bg-[#020716] pt-12 pb-24 font-['Space_Grotesk'] text-slate-300 md:pt-16 md:pb-32"
    >
      <link rel="stylesheet" href={FONTS} precedence="default" />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(56,132,255,0.12),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--x,-999px)_var(--y,-999px),rgba(56,132,255,0.12),transparent_70%)]"
      />

      {/* Centered Heading matching other sections */}
      <div className="relative mx-auto max-w-6xl px-6 md:px-12 lg:px-20">
        <div className="mx-auto text-center">
          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: EASE_FLUID }}
            className="text-xl sm:text-2xl font-semibold text-sky-200"
          >
            Domains
          </Motion.p>


          <h2
            id="domains-heading"
            style={{ fontFamily: "HeroSpace, Arial, sans-serif", fontWeight: 650 }}
            className="mt-4 pb-2 text-4xl min-[375px]:text-5xl leading-[0.99] tracking-[-0.065em] text-white sm:text-6xl lg:text-[clamp(3rem,5.6vw,4.75rem)]"
          >
            <MaskedWords
              text="Choose your domain that suits you"
              accentLast={1}
            />
          </h2>

          <Motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE_FLUID }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed md:text-lg"
          >
            Every hackathon runs on eight specialized teams flowing one after
            another—hover any card to pause and inspect.
          </Motion.p>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={
              isPaused ? "Resume horizontal flow" : "Pause horizontal flow"
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-sky-200/15 bg-[#071331] px-4 py-2 font-['JetBrains_Mono'] text-xs text-sky-200 transition hover:border-sky-300/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
            <span>{isPaused ? "Resume flow" : "Pause flow"}</span>
          </button>
        </div>
      </div>

      {/* Horizontal One-After-Another Cards Stream */}
      <div className="relative mt-12 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={`flex w-max gap-5 px-6 ${reduceMotion ? "flex-wrap justify-center w-auto" : "animate-domain-stream"
            } ${isPaused ? "stream-paused" : ""}`}
        >
          {track.map((domain, idx) => (
            <DomainCard key={`${domain.id}-${idx}`} domain={domain} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes domainStream {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .animate-domain-stream {
          animation: domainStream 36s linear infinite;
          will-change: transform;
        }

        .animate-domain-stream:hover,
        .stream-paused {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

export default Domains;
