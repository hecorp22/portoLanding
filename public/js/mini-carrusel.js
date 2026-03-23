(() => {
  if (window.__PB_MINI_CAROUSEL_INIT__) return;
  window.__PB_MINI_CAROUSEL_INIT__ = true;

  function init(section) {
    if (section.__pbInited) return;
    section.__pbInited = true;

    const track = section.querySelector("[data-track]");
    const cards = section.querySelectorAll("[data-card]");
    const prev = section.querySelector('[data-btn="prev"]');
    const next = section.querySelector('[data-btn="next"]');
    if (!track || cards.length < 2 || !prev || !next) return;

    let index = 0;

    const gap = Number(section.dataset.gap || "16");
    const autoplayMs = Number(section.dataset.autoplay || "0");

    const stepPx = () => {
      const first = track.querySelector("[data-card]");
      if (!first) return 0;
      return first.getBoundingClientRect().width + gap;
    };

    const clamp = () => {
      const max = Math.max(0, cards.length - 1);
      index = Math.max(0, Math.min(index, max));
    };

    const render = () => {
      clamp();
      track.style.transform = `translateX(-${index * stepPx()}px)`;
    };

    const move = (dir) => {
      index += dir;
      render();
    };

    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    window.addEventListener("resize", render);

    // autoplay opcional
    if (autoplayMs > 0) {
      let t = setInterval(() => move(1), autoplayMs);
      section.addEventListener("mouseenter", () => clearInterval(t));
      section.addEventListener("mouseleave", () => (t = setInterval(() => move(1), autoplayMs)));
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-mini-carousel]").forEach(init);
  });
})();
