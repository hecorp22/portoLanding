import Swiper from "swiper";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

declare global {
  interface HTMLElement {
    __pbSwiper?: any;
  }
}

export function initSloganCoverflow(rootSelector = ".pb-swiper") {
  const root = document.querySelector(rootSelector) as HTMLElement | null;
  if (!root) return;

  // evita reinicializar
  if (root.__pbSwiper) return;

  const interval = Number((root as HTMLElement).dataset.interval || "4200");

  root.__pbSwiper = new Swiper(root, {
    modules: [EffectCoverflow, Pagination, Autoplay],
    effect: "coverflow",
    centeredSlides: true,
    slidesPerView: "auto",
    grabCursor: true,
    loop: true,
    speed: 700,
    autoplay: interval > 0 ? { delay: interval, disableOnInteraction: false } : false,
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 220,
      modifier: 1.15,
      slideShadows: true,
    },
    pagination: {
      el: root.querySelector(".swiper-pagination") as HTMLElement,
      clickable: true,
    },
  });
}
