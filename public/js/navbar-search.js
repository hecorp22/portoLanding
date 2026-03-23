(() => {
  // evita inicializar dos veces (HMR / recargas parciales)
  if (window.__PB_NAVBAR_SEARCH_INIT__) return;
  window.__PB_NAVBAR_SEARCH_INIT__ = true;

  function initNavbar(root) {
    const openBtn = root.querySelector("[data-pb-search-open]");
    const modal = root.querySelector("[data-pb-search-modal]");
    const backdrop = root.querySelector("[data-pb-search-backdrop]");
    const closeBtn = root.querySelector("[data-pb-search-close]");
    const input = root.querySelector("[data-pb-search-input]");

    if (!openBtn || !modal || !backdrop || !closeBtn || !input) return;

    const isHidden = () => modal.classList.contains("pb-hidden");

    function openModal() {
      modal.classList.remove("pb-hidden");
      setTimeout(() => input.focus(), 0);
    }

    function closeModal() {
      modal.classList.add("pb-hidden");
      input.value = "";
    }

    openBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !isHidden()) closeModal();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const q = input.value.trim().toLowerCase();
      const map = { hombre:"#hombre", mujer:"#mujer", parejas:"#parejas", polos:"#polos" };
      const target = map[q];
      if (target) {
        closeModal();
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Inicializa todos los navbars (por si algún día hay más de uno)
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-pb-navbar]").forEach(initNavbar);
  });
})();
