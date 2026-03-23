(() => {
  if (window.__PB_SLOGAN_PRO__) return;
  window.__PB_SLOGAN_PRO__ = true;

  function init(root) {
    if (root.__init) return;
    root.__init = true;

    const viewport = root.querySelector("[data-viewport]");
    const track = root.querySelector("[data-track]");
    const slides = Array.from(root.querySelectorAll("[data-slide]"));
    const dots = Array.from(root.querySelectorAll("[data-dots] button"));
    const prev = root.querySelector('[data-nav="prev"]');
    const next = root.querySelector('[data-nav="next"]');

    if (!viewport || !track || slides.length < 2) return;

    const gap = Number(root.dataset.gap || "18");
    const peek = Number(root.dataset.peek || "28");

    let index = 0;
    let x = 0;              // translateX
    let startX = 0;
    let lastX = 0;
    let dragging = false;

    function slideWidth() {
      const r = slides[0].getBoundingClientRect();
      return r.width + gap;
    }

    function clampX(val) {
      const maxIndex = slides.length - 1;
      const min = -maxIndex * slideWidth();
      const max = 0;
      return Math.max(min, Math.min(max, val));
    }

    function setX(val, animate = true) {
      x = clampX(val);
      track.style.transition = animate ? "transform 650ms cubic-bezier(.22,.8,.22,1)" : "none";
      track.style.transform = `translateX(${x}px)`;
    }

    function setIndex(i, animate = true) {
      index = (i + slides.length) % slides.length;
      dots.forEach((d, k) => d.classList.toggle("bg-white/60", k === index));
      setX(-(index * slideWidth()) + peek, animate);
    }

    function onDown(clientX) {
      dragging = true;
      startX = clientX;
      lastX = clientX;
      track.style.transition = "none";
    }

    function onMove(clientX) {
      if (!dragging) return;
      const dx = clientX - startX;
      setX((-(index * slideWidth()) + peek) + dx, false);
      lastX = clientX;
    }

    function onUp(clientX) {
      if (!dragging) return;
      dragging = false;
      const dx = clientX - startX;

      // umbral para cambiar slide
      const threshold = slideWidth() * 0.18;
      if (dx < -threshold) index += 1;
      else if (dx > threshold) index -= 1;

      setIndex(index, true);
    }

    // mouse
    viewport.addEventListener("mousedown", (e) => onDown(e.clientX));
    window.addEventListener("mousemove", (e) => onMove(e.clientX));
    window.addEventListener("mouseup", (e) => onUp(e.clientX));

    // touch
    viewport.addEventListener("touchstart", (e) => onDown(e.touches[0].clientX), { passive: true });
    viewport.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX), { passive: true });
    viewport.addEventListener("touchend", (e) => onUp(lastX));

    // nav
    prev?.addEventListener("click", () => setIndex(index - 1));
    next?.addEventListener("click", () => setIndex(index + 1));

    dots.forEach((d, i) => d.addEventListener("click", () => setIndex(i)));

    window.addEventListener("resize", () => setIndex(index, false));

    // init
    setIndex(0, false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-pro-slider]").forEach(init);
  });
})();
