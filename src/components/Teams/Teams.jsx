import { ArrowUpRight, Crown, Medal, Users } from "lucide-react";
import GridBackground from "../ui/GridBackground";

// The roster is kept as data so the club can replace the initial directory
// with its approved names and portraits without changing the card layout.
const members = [
  {
    name: "Jasmini Balla",
    designation: "Club member",
    role: "Task collaborator",
    initials: "JB",
  },
  {
    name: "Haneeshcods",
    designation: "Club member",
    role: "Task collaborator",
    initials: "H",
  },
];

const organisers = [
  { name: "Core Administration", designation: "Club leadership", role: "Organisers", initials: "CA" },
  { name: "Event Operations", designation: "Planning & delivery", role: "Organisers", initials: "EO" },
  { name: "Community Team", designation: "Member experience", role: "Organisers", initials: "CT" },
];

function ProfileCard({ person, index }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-sky-200/10 bg-[#071331]/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300/45 hover:shadow-[0_18px_45px_-25px_rgba(56,189,248,0.55)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_circle_at_50%_0%,rgba(56,189,248,0.12),transparent_65%)] opacity-0 transition-opacity group-hover:opacity-100"
      />
      <div className="relative flex items-start gap-4">
        <div
          aria-label={`${person.name} profile image placeholder`}
          role="img"
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-200/20 bg-gradient-to-br from-sky-400/25 via-blue-500/20 to-indigo-500/30 font-['Space_Grotesk'] text-lg font-bold text-sky-100 shadow-inner shadow-sky-100/5 sm:h-[4.5rem] sm:w-[4.5rem]"
        >
          {person.initials}
        </div>
        <div className="min-w-0 pt-1">
          <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-sky-200/65">
            {person.designation}
          </p>
          <h4 className="mt-1 break-words font-['Space_Grotesk'] text-lg font-semibold text-white">
            {person.name}
          </h4>
          <p className="mt-1 text-sm text-slate-400">{person.role}</p>
        </div>
      </div>
      <div className="relative mt-5 flex items-center justify-between border-t border-sky-100/10 pt-4">
        <span className="font-['JetBrains_Mono'] text-[11px] text-slate-500">
          PROFILE {String(index + 1).padStart(2, "0")}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.8)]" />
      </div>
    </article>
  );
}

function Teams() {
  return (
    <section
      id="teams"
      aria-labelledby="teams-heading"
      className="relative isolate overflow-hidden bg-[#020716] px-6 py-20 text-slate-300 sm:py-24 lg:px-10"
    >
      <GridBackground />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#020716]/75" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[min(900px,100%)] -translate-x-1/2 rounded-full bg-sky-500/[0.08] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.28em] text-sky-200/75">
            Team SRM Hackathon
          </p>
          <h2
            id="teams-heading"
            className="mt-4 font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            People who <span className="text-sky-300">make it happen.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Meet the organisers building the experience and the members moving our community forward.
          </p>
        </header>

        <section aria-labelledby="leaderboard-heading" className="mt-14 sm:mt-16">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-sky-200/60">Community standings</p>
              <h3 id="leaderboard-heading" className="mt-1 font-['Space_Grotesk'] text-2xl font-semibold text-white sm:text-3xl">
                Club leaderboard
              </h3>
            </div>
            <span className="rounded-full border border-sky-200/15 bg-sky-300/[0.06] px-3 py-1.5 font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-sky-100/70">
              Verified contributions
            </span>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-sky-200/15 bg-gradient-to-br from-[#0a1c43]/90 via-[#071331]/90 to-[#050b1f]/95 p-6 sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="relative grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-200/20 bg-amber-300/10 text-amber-200">
                  <Crown size={22} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-['Space_Grotesk'] text-xl font-semibold text-white">Your work deserves the spotlight.</h4>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                    Rankings will appear here as club contributions are verified. Points recognise completed tasks, merged pull requests, reviews, and issue work.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-sky-100/10 bg-[#020716]/45 p-5 text-center">
                <Medal className="mx-auto text-sky-200/80" size={25} aria-hidden="true" />
                <p className="mt-3 font-['Space_Grotesk'] text-lg font-semibold text-white">Standings are on the way</p>
                <p className="mt-1 text-sm text-slate-400">Verified member scores will show here.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="organisers-heading" className="mt-14 sm:mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-sky-200/60">The people behind the scenes</p>
              <h3 id="organisers-heading" className="mt-1 font-['Space_Grotesk'] text-2xl font-semibold text-white sm:text-3xl">Meet the organisers</h3>
            </div>
            <Users className="mb-1 hidden text-sky-200/70 sm:block" size={23} aria-hidden="true" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {organisers.map((person, index) => <ProfileCard key={person.name} person={person} index={index} />)}
          </div>
          <p className="mt-3 text-xs text-slate-500">Official organiser names and portraits can be added when the club roster is provided.</p>
        </section>

        <section aria-labelledby="members-heading" className="mt-14 sm:mt-16">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-sky-200/60">Built by the community</p>
              <h3 id="members-heading" className="mt-1 font-['Space_Grotesk'] text-2xl font-semibold text-white sm:text-3xl">Our members</h3>
            </div>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-200 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 focus-visible:outline-offset-4">
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((person, index) => <ProfileCard key={person.name} person={person} index={index} />)}
          </div>
          <p className="mt-3 text-xs text-slate-500">Member profiles use initials until approved photographs are available.</p>
        </section>
      </div>
    </section>
  );
}

export default Teams;
