export default function scrollToSection(section) {
  const target = document.querySelector(`[data-section="${section}"]`);
  if (!target) return;
  const offset = document.querySelector("nav")?.offsetHeight ?? 0;
  window.scrollTo({
    top: window.scrollY + target.getBoundingClientRect().top - offset,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
