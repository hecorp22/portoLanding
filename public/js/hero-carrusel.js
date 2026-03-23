(() => {
  if (window.__PB_HERO_INIT__) return;
  window.__PB_HERO_INIT__ = true;

  function init(root) {
    if (root.__pbInit) return;
    root.__pbInit = true;

    const track = root.querySelector("[data-track]");
    const slides = root.querySelectorAll("[data-slide]");
    if (!track || slides.length < 2) return;

    const interval = Number(root.dataset.interval || "6000");

    let index = 0;
    let timer = null;

    const go = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
    };

    const next = () => {
      index = (index + 1) % slides.length;
      go();
    };

    const start = () => {
      stop();
      timer = setInterval(next, interval);
    };

    const stop = () => {
      if (timer) clearInterval(timer);
      timer = null;
    };

    // pausa al hover (se siente premium)
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);

    go();
    start();
  }

  function boot() {
    document.querySelectorAll("[data-hero-carousel]").forEach(init);
  }

  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("astro:page-load", boot);
})();
