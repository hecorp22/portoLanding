(() => {
  if (window.__PB_MOSAIC_ROT_INIT__) return;
  window.__PB_MOSAIC_ROT_INIT__ = true;

  function init(root) {
    if (root.__pbInit) return;
    root.__pbInit = true;

    const heroes = Array.from(root.querySelectorAll("[data-hero]"));
    const thumbs = Array.from(root.querySelectorAll("[data-thumb]"));
    const counter = root.querySelector("[data-hero-counter]");
    const interval = Number(root.dataset.interval || "4500");
    const thumbsCount = Number(root.dataset.thumbsCount || "3");

    if (heroes.length < 2) return;

    let idx = 0;

    function pad2(n) {
      return String(n).padStart(2, "0");
    }

    function setHero(i) {
      idx = (i + heroes.length) % heroes.length;

      heroes.forEach((el, k) => {
        el.style.opacity = k === idx ? "1" : "0";
        // aseguramos overlay bien apilado
        el.style.position = "absolute";
        el.style.inset = "0";
      });

      if (counter) counter.textContent = `${pad2(idx + 1)} / ${pad2(heroes.length)}`;

      // actualiza thumbs para que muestren “los siguientes”
      updateThumbs();
    }

    function updateThumbs() {
      if (!thumbs.length) return;

      thumbs.forEach((btn) => {
        const slot = Number(btn.getAttribute("data-thumb-slot") || "0");
        const nextIndex = (idx + slot + 1) % heroes.length;

        btn.setAttribute("data-thumb-index", String(nextIndex));

        const img = btn.querySelector("[data-thumb-img]");
        const label = btn.querySelector("[data-thumb-label]");

        if (img) {
          img.src = heroes[nextIndex].getAttribute("src") || img.src;
          img.alt = heroes[nextIndex].getAttribute("alt") || img.alt;
        }

        if (label) label.textContent = `Look ${pad2(nextIndex + 1)}`;
      });
    }

    // init
    setHero(0);

    // Click thumb -> cambia hero al index que tenga ese botón
    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = Number(btn.getAttribute("data-thumb-index") || "0");
        setHero(t);
      });
    });

    // Autoplay
    let tmr = setInterval(() => setHero(idx + 1), interval);

    // Pausa al hover
    root.addEventListener("mouseenter", () => clearInterval(tmr));
    root.addEventListener("mouseleave", () => {
      clearInterval(tmr);
      tmr = setInterval(() => setHero(idx + 1), interval);
    });
  }

  function boot() {
    document.querySelectorAll("[data-mosaic-rotating]").forEach(init);
  }

  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("astro:page-load", boot);
})();
