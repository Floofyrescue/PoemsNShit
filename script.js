// Barre de progression de lecture
const barre = document.getElementById("progression");
function majProgression() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  barre.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", majProgression, { passive: true });
majProgression();

// Apparition douce des textes au défilement
const elements = document.querySelectorAll(".apparait");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  elements.forEach((el) => obs.observe(el));
} else {
  elements.forEach((el) => el.classList.add("visible"));
}
