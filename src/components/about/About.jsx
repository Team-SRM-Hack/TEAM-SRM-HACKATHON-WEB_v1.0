import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  animate,
  motion as Motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import hackImg from "../Events/hack.jpg";
import ideaImg from "../Events/idea.jpg";
import semiImg from "../Events/semi.jpg";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Space+Grotesk:wght@400;500;600;700&display=swap";

const stats = [
  { value: 10, label: "events conducted" },
  { value: 500, label: "members in the community" },
];

const mission = [
  "Run student hackathons where an idea can become a working project.",
  "Help students find teammates whose skills complete their own.",
  "Build a developer mindset through hands-on practice and industry exposure.",
];

const objectives = [
  {
    title: "Learn by building",
    text: "Give every member hands-on experience with real-world problems and products.",
  },
  {
    title: "Grow together",
    text: "Connect students with peers, mentors and industry experts.",
  },
  {
    title: "Lead from within",
    text: "Let members take ownership across tech, creatives, content, publicity, finance, logistics and sponsorship.",
  },
];

const initiatives = [
  {
    name: "Hackathons",
    event: "Hackathon 9.0",
    image: hackImg,
    text: "Build a real-world project against the clock with your team.",
  },
  {
    name: "Ideathons",
    event: "Ideathon 6.0",
    image: ideaImg,
    text: "Brainstorm ideas and shape them into solutions that matter.",
  },
  {
    name: "Coding competitions",
    event: "Semicolon 11.0",
    image: semiImg,
    text: "Test your logic and problem solving.",
  },
  {
    name: "Workshops",
    text: "Pick up practical skills you can use in your next build.",
  },
];

const glowFollow =
  "pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,50%),rgba(96,165,250,0.28),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100";

const accent =
  "font-['Instrument_Serif'] font-normal italic tracking-normal text-[#a9d4ff]";

function scrollToSection(id) {
  const element = document.querySelector(`[data-section="${id}"]`);
  if (!element) return;

  window.scrollTo({
    top: element.getBoundingClientRect().top + window.scrollY - 80,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

function Reveal({ children, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </Motion.div>
  );
}

// Fixed pseudo-random positions, so the sky looks the same on every render
const stars = Array.from({ length: 140 }, (_, i) => ({
  left: (i * 61.803) % 100,
  top: (i * 38.197 + (i % 7) * 4.3) % 100,
  size: i % 11 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  delay: (i % 9) * 0.45,
}));

function NightSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Soft cloud streaks */}
      <div className="absolute -left-1/4 top-[2%] h-64 w-[90%] -rotate-12 rounded-full bg-blue-600/25 blur-[90px]" />
      <div className="absolute -right-1/4 top-[9%] h-52 w-[80%] rotate-12 rounded-full bg-sky-500/20 blur-[90px]" />
      <div className="absolute -right-1/3 top-[45%] h-72 w-[80%] -rotate-12 rounded-full bg-blue-700/20 blur-[110px]" />
      <div className="absolute -left-1/3 top-[70%] h-72 w-[80%] rotate-12 rounded-full bg-blue-600/15 blur-[110px]" />

      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-sky-100/70 motion-safe:animate-pulse"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            boxShadow: star.size > 2 ? "0 0 8px 2px #60a5fa" : "none",
          }}
        />
      ))}
    </div>
  );
}

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{reduceMotion ? value : count}+</span>
      <span className="sr-only">{value}+</span>
    </span>
  );
}

const vision =
  "A campus where every student with an idea has the people and the confidence to build it.";

function VisionWord({ progress, index, total, children }) {
  const start = (index / total) * 0.8;
  const opacity = useTransform(progress, [start, start + 0.2], [0.25, 1]);
  const reduceMotion = useReducedMotion();

  return (
    <Motion.span style={{ opacity: reduceMotion ? 1 : opacity }}>
      {children}{" "}
    </Motion.span>
  );
}

// The eclipse ring draws itself and the words light up as the reader scrolls
function Vision() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "center 0.5"],
  });

  const glow = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const words = vision.split(" ");

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-24 flex aspect-square w-full max-w-[min(720px,max(420px,84vh))] items-center justify-center md:mt-32"
    >
      <Motion.div
        aria-hidden="true"
        style={{ opacity: reduceMotion ? 1 : glow }}
        className="absolute inset-0 rounded-full bg-[#020716] shadow-[0_0_90px_6px_rgba(56,132,255,0.45),inset_0_0_90px_rgba(56,132,255,0.28)]"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full -rotate-90 overflow-visible"
      >
        <circle
          cx="50"
          cy="50"
          r="49.8"
          fill="none"
          stroke="#1e3a6e"
          strokeWidth="0.2"
        />

        <Motion.circle
          cx="50"
          cy="50"
          r="49.8"
          fill="none"
          stroke="#cfe6ff"
          strokeWidth="0.5"
          strokeLinecap="round"
          style={{ pathLength: reduceMotion ? 1 : scrollYProgress }}
        />
      </svg>

      <div className="relative w-[82%] text-center">
        <h3 className="text-sm font-medium text-sky-300">Our vision</h3>
        <p className="sr-only">{vision}</p>

        <p
          aria-hidden="true"
          className="mt-3 text-lg font-medium leading-snug text-white sm:text-3xl md:mt-6 md:text-[2.4rem] md:leading-[1.2]"
        >
          {words.map((word, i) => (
            <VisionWord
              key={`${word}-${i}`}
              progress={scrollYProgress}
              index={i}
              total={words.length}
            >
              <span className={i >= words.length - 2 ? accent : ""}>
                {word}
              </span>
            </VisionWord>
          ))}
        </p>
      </div>
    </div>
  );
}

// Stores the pointer position on the element so the glow can follow it
function trackPointer(event) {
  const box = event.currentTarget.getBoundingClientRect();

  event.currentTarget.style.setProperty(
    "--x",
    `${event.clientX - box.left}px`
  );

  event.currentTarget.style.setProperty(
    "--y",
    `${event.clientY - box.top}px`
  );
}

function Activities() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const reduceMotion = useReducedMotion();
  const current = initiatives[active];

  const handleKeyDown = (event) => {
    const last = initiatives.length - 1;

    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Club activities"
        className="grid grid-cols-2 gap-2 rounded-3xl border border-sky-200/10 bg-[#071331] p-2 lg:grid-cols-4"
      >
        {initiatives.map((item, index) => {
          const selected = index === active;

          return (
            <button
              key={item.name}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`activity-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="activity-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={handleKeyDown}
              className={`relative rounded-2xl px-3 py-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 md:text-base ${selected
                ? "text-[#04102a]"
                : "text-slate-200 hover:bg-sky-300/10"
                }`}
            >
              {selected && (
                <Motion.span
                  layoutId="activity-highlight"
                  className="absolute inset-0 rounded-2xl bg-[#dcecff]"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              )}

              <span className="relative">{item.name}</span>
            </button>
          );
        })}
      </div>

      <div
        id="activity-panel"
        role="tabpanel"
        aria-labelledby={`activity-tab-${active}`}
        className="mt-4 overflow-hidden rounded-3xl border border-sky-200/10 bg-[#071331]"
      >
        <Motion.div
          key={current.name}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid lg:min-h-[560px] lg:grid-cols-[1.25fr_1fr]"
        >
          <div className="relative flex h-80 items-center justify-center overflow-hidden p-4 sm:h-[480px] lg:h-[560px]">
            {current.image ? (
              <>
                <img
                  src={current.image}
                  alt=""
                  className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-3xl"
                />

                <img
                  src={current.image}
                  alt={`${current.event} poster`}
                  className="relative h-full w-full rounded-2xl object-contain"
                />
              </>
            ) : (
              <div
                aria-hidden="true"
                className="relative flex h-64 w-64 items-center justify-center sm:h-96 sm:w-96"
              >
                <div className="absolute inset-0 rounded-full border border-sky-200/20 motion-safe:animate-[spin_18s_linear_infinite]">
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-sky-200 shadow-[0_0_14px_4px_rgba(96,165,250,0.8)]" />
                </div>

                <div className="absolute inset-8 rounded-full border border-sky-200/30 motion-safe:animate-[spin_11s_linear_infinite_reverse]">
                  <span className="absolute -bottom-1 left-1/2 h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_3px_rgba(96,165,250,0.8)]" />
                </div>

                <div className="flex h-36 w-36 items-center justify-center rounded-full border-t-2 border-sky-100 bg-[#020716] text-center shadow-[0_-18px_80px_rgba(56,132,255,0.6)] sm:h-56 sm:w-56">
                  <span className={`${accent} text-2xl sm:text-4xl`}>
                    learn. build.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center p-7 md:p-12">
            {current.event && (
              <p className="text-sm font-medium text-sky-300">
                {current.event}
              </p>
            )}

            <h4 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {current.name}
            </h4>

            <p className="mt-4 text-lg leading-relaxed text-slate-200">
              {current.text}
            </p>
          </div>
        </Motion.div>
      </div>
    </div>
  );
}

const About = () => {
  const navigate = useNavigate();

  return (
    <section
      onPointerMove={trackPointer}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#040b1f] px-6 pt-24 text-left font-['Space_Grotesk'] text-slate-300 md:px-12 md:pt-32 lg:px-20"
    >
      <link rel="stylesheet" href={FONTS} precedence="default" />

      <NightSky />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--x,-999px)_var(--y,-999px),rgba(56,132,255,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Introduction - Centered */}
        <Reveal className="pt-10">
          <p className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            About <span className="text-[#65afff]">us</span>
          </p>

          <h2
            id="about-heading"
            className="mt-6 text-center bg-gradient-to-b from-white to-[#cfe4ff] bg-clip-text pb-2 text-4xl min-[375px]:text-5xl font-bold leading-[1.05] tracking-tighter text-transparent sm:text-6xl lg:whitespace-nowrap lg:text-[clamp(3rem,5.6vw,4.75rem)]"
          >
            Where ideas find their <span className={accent}>team.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed md:text-lg">
            Team SRM Hackathon is a student club at SRMIST for developers,
            designers, organisers and problem solvers. We bring students
            together to build, experiment and learn through technology events.
          </p>
        </Reveal>

        <Reveal>
          <dl className="mx-auto mt-14 grid max-w-xl grid-cols-2 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col px-4 text-center">
                <dt className="order-2 mt-1 text-sm text-slate-300">
                  {stat.label}
                </dt>

                <dd className="text-4xl font-semibold text-white md:text-5xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Vision />

        {/* Mission */}
        <Reveal className="mt-24 md:mt-32">
          <h3 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
            Our <span className={accent}>mission</span>
          </h3>

          <ul className="mx-auto mt-10 max-w-3xl space-y-3">
            {mission.map((point) => (
              <li
                key={point}
                onPointerMove={trackPointer}
                className="group relative flex items-center gap-5 overflow-hidden rounded-full border border-sky-200/10 bg-[#071331] px-6 py-5 leading-relaxed text-slate-200 transition hover:border-sky-300/60 hover:text-white md:px-8 md:text-lg"
              >
                <span aria-hidden="true" className={glowFollow} />

                <span
                  aria-hidden="true"
                  className="relative h-3 w-3 shrink-0 rounded-full border border-sky-200 transition group-hover:bg-sky-200 group-hover:shadow-[0_0_14px_4px_rgba(96,165,250,0.8)]"
                />

                <span className="relative">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Objectives */}
        <Reveal className="mt-24 md:mt-32">
          <h3 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
            What we <span className={accent}>aim for</span>
          </h3>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {objectives.map((objective) => (
              <li
                key={objective.title}
                onPointerMove={trackPointer}
                className="group relative overflow-hidden rounded-3xl border border-sky-200/10 bg-[#071331] p-7 transition duration-300 hover:border-sky-300/50 motion-safe:hover:-translate-y-2"
              >
                <span aria-hidden="true" className={glowFollow} />

                <h4 className="relative text-xl font-semibold text-white">
                  {objective.title}
                </h4>

                <p className="relative mt-3 leading-relaxed text-slate-200">
                  {objective.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Initiatives and activities */}
        <Reveal className="mt-24 md:mt-32">
          <h3 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
            What we <span className={accent}>do</span>
          </h3>

          <Activities />
        </Reveal>

        <Reveal className="mt-20 md:mt-24">
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/events")}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-slate-100 px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
            >
              View events <ArrowUpRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:border-sky-300/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
            >
              Contact us <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Smooth transition into Domains */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mx-6 mt-16 h-24 bg-gradient-to-b from-transparent to-[#020716] md:-mx-12 md:mt-24 md:h-32 lg:-mx-20"
      />
    </section>
  );
};

export default About;