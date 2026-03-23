(() => {
  function initOne(root) {
    if (!root) return;
    if (root.__pbSwiper) return;

    const interval = Number(root.dataset.interval || "4200");

    const Swiper = window.__PB_SWIPER__?.Swiper;
    const mods = window.__PB_SWIPER_MODULES__;

    if (!Swiper || !mods) {
      console.warn("[PB] Swiper no cargó aún.");
      return;
    }

    const { EffectCoverflow, Pagination, Autoplay, FreeMode } = mods;

    root.__pbSwiper = new Swiper(root, {
      modules: [EffectCoverflow, Pagination, Autoplay, FreeMode],
      effect: "coverflow",
      centeredSlides: true,
      slidesPerView: "auto",
      grabCursor: true,
      loop: true,
      speed: 750,

      freeMode: true,
      freeModeMomentum: true,
      freeModeMomentumRatio: 0.9,
      freeModeMomentumVelocityRatio: 0.9,

      autoplay: interval > 0
        ? { delay: interval, disableOnInteraction: false }
        : false,

      coverflowEffect: {
        rotate: 0,
        stretch: 80,
        depth: 240,
        modifier: 1,
        slideShadows: true,
      },

      pagination: {
        el: root.querySelector(".swiper-pagination"),
        clickable: true,
      },
    });
  }

  function boot() {
    document.querySelectorAll(".pb-swiper").forEach((el) => initOne(el));
  }

  window.__PB_BOOT_SLOGAN__ = boot;
})();
