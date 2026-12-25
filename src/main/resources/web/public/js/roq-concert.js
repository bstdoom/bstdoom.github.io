(() => {
  const gallery = document.querySelector("[data-event-gallery]");
  if (!gallery) {
    return;
  }

  const viewport = gallery.querySelector(".event-gallery-viewport");
  const slides = Array.from(gallery.querySelectorAll(".event-gallery-slide"));
  const controls = gallery.querySelector(".event-gallery-controls");
  const position = gallery.querySelector(".event-gallery-position");
  if (!viewport || !controls || !position || slides.length < 2) {
    return;
  }

  const previous = gallery.querySelector("[data-gallery-direction='previous']");
  const next = gallery.querySelector("[data-gallery-direction='next']");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;

  const updatePosition = () => {
    activeIndex = Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth)));
    position.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  const show = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    viewport.scrollTo({
      left: slides[activeIndex].offsetLeft - slides[0].offsetLeft,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    position.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  previous?.addEventListener("click", () => show(activeIndex - 1));
  next?.addEventListener("click", () => show(activeIndex + 1));
  viewport.addEventListener("scroll", updatePosition, { passive: true });

  controls.hidden = false;
  updatePosition();
})();
