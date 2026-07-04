export function scrollToSection(selector: string, offset = 80) {
  const target = document.querySelector(selector);
  if (!target) return;

  const top =
    target.getBoundingClientRect().top -
    document.body.getBoundingClientRect().top -
    offset;

  window.scrollTo({ top, behavior: "smooth" });
}
