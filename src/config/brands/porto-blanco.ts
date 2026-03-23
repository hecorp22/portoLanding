export const portoBlanco = {
  // ya tienes mosaics.rotating...

  mosaics: {
    rotating: {
      title: "Colección destacada",
      subtitle: "LOOKBOOK",
      interval: 4500,
      // si tienes 9 imágenes reales:
      images: Array.from({ length: 9 }, (_, i) => ({
        src: `/images/mosaico/mosaico-${i + 1}.jpg`,
        alt: `Look ${i + 1}`,
      })),
    },
  grid4: {
    id: "destacados",
    title: "Destacados",
    subtitle: "MOSAIKO 2×2",
    images: Array.from({ length: 4 }, (_, i) => ({
      src: `/images/grid/grid-${i + 1}.jpg`,
      alt: `Destacado ${i + 1}`,
    })),
  },
  },
  carousels: {
    damas: {
      id: "damas",
      title: "Damas",
      subtitle: "Colección",
      autoplay: 4500,
      gap: 16,
      images: Array.from({ length: 6 }, (_, i) => `/images/damas/dama-${i + 1}.jpg`),
    },
    caballeros: {
      id: "caballeros",
      title: "Caballeros",
      subtitle: "Colección",
      autoplay: 4500,
      gap: 16,
      images: Array.from({ length: 20 }, (_, i) => `/images/caballeros/caballeros-${i + 1}.jpg`),
    },
    conjuntos: {
      id: "conjuntos",
      title: "Conjuntos",
      subtitle: "Colección",
      autoplay: 4500,
      gap: 16,
      images: Array.from({ length: 8 }, (_, i) => `/images/conjuntos/conjunto-${i + 1}.jpg`),
    },
    accesorios: {
      id: "accesorios",
      title: "Accesorios",
      subtitle: "Colección",
      autoplay: 4500,
      gap: 16,
      images: Array.from({ length: 6 }, (_, i) => `/images/accesorios/accesorio-${i + 1}.jpg`),
    },
  },
slogans: {
    coverflow: {
      subtitle: "MANIFIESTO",
      title: "Enamórate de tu outfit",
      interval: 4200,
      items: [
        {
          title: "Casual",
          text: "Vestir no es solo cotidiano: es crear una tendencia con un estilo elegante y vanguardista.",
        },
        {
          title: "Materiales",
          text: "Las mejores telas y estilos. Alta gama de diseños para cualquier personalidad.",
        },
        {
          title: "Gestión",
          text: "Disponibilidad inmediata, líneas de entrega eficientes y variedad de estilos.",
        },
        {
          title: "Calidad",
          text: "Cortes únicos, acabados simétricos y frescura en cada prenda.",
        },
      ],
    },
  },
  hero: {
    id: "hero",
    interval: 6000,
    title: "Estilo premium",
    subtitle: "Outfits, polos y conjuntos listos para verte impecable.",
    slides: Array.from({ length: 4 }, (_, i) => `/images/hero-${i + 1}.jpg`),
  },

  footer: {
    brand: "PORTO BLANCO",
    place: "Córdoba, Veracruz · MX",
    description:
      "Ropa premium. Outfits, polos y conjuntos listos para elevar tu estilo.",
    badges: ["Envíos", "Cambios", "Atención WhatsApp"],

    categories: [
      { label: "Hombre", href: "#hombre" },
      { label: "Mujer", href: "#mujer" },
      { label: "Parejas", href: "#parejas" },
      { label: "Polos", href: "#polos" },
    ],

    contact: {
      whatsapp: "https://wa.me/52XXXXXXXXXX", // cambia
      instagram: "#",
      facebook: "#",
      email: "ventas@portoblanco.mx",
    },

    legal: {
      privacyHref: "#",
      termsHref: "#",
    },
  },
} as const;
