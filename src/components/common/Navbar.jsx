import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoImage from "../../assets/images/hack-logo.png";
import scrollToSection from "./scrollToSection";
import styles from "./Navbar.module.css";

const sections = ["about", "domains", "events", "teams", "contact"];
const ROUTE_MAP = {
  domains: "/domains",
  events: "/events",
  teams: "/teams",
};

export default function Navbar() {
  const { pathname } = useLocation();
  const navTo = useNavigate();
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const routeSection = Object.entries(ROUTE_MAP).find(
      ([, path]) => path === pathname,
    )?.[0];

    if (routeSection) {
      setActive(routeSection);
      const onScroll = () => setScrolled(window.scrollY > 16);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const targets = Array.from(document.querySelectorAll("[data-section]"));
    function updatePosition() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = targets.findLast(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35,
      );
      setActive(atEnd ? "contact" : (current?.dataset.section ?? "home"));
      setScrolled(window.scrollY > 16);
    }
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event) {
      if (!nav.current.contains(event.target)) setMenuOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 901px)");
    const close = () => setMenuOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  function navigate(section) {
    setMenuOpen(false);
    if (ROUTE_MAP[section]) {
      navTo(ROUTE_MAP[section]);
      return;
    }
    if (pathname !== "/") {
      navTo("/", { state: section === "home" ? undefined : { scrollTo: section } });
      return;
    }
    scrollToSection(section);
  }

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className={styles.nav}
      data-solid={scrolled || menuOpen}
    >
      <div className={styles.row}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => navigate("home")}
          aria-label="Team SRM Hackathon home"
        >
          <img src={logoImage} alt="" />
          Team SRM Hackathon
        </button>
        <button
          type="button"
          ref={toggle}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={styles.toggle}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={styles.links} data-open={menuOpen} id="site-navigation">
          {sections.map((section) => (
            <button
              type="button"
              key={section}
              aria-current={active === section ? "page" : undefined}
              onClick={() => navigate(section)}
            >
              {section === "contact" ? (
                <>
                  Contact us <ArrowUpRight size={18} />
                </>
              ) : (
                section[0].toUpperCase() + section.slice(1)
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
