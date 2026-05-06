export const products = [
  // =========================
  // CERVEZAS
  // =========================
  {
    name: "Ribereña Pilsen",
    slug: "riberenia-pilsen",
    image: "/images/cervezas/cerveza-1.png",
    description:
      "Cerveza artesanal sin filtrar, baja en gluten y envasada en origen (Vallenar). Estilo Pilsen refrescante, color amarillo pajizo, cuerpo ligero y suave amargor.",
    price: 1990,
    category: "cervezas",
    beer: {
      style: "Pilsen",
      abv: 6,
      ibu: 20,
      color: "Amarillo pajizo",
    },
  },
  {
    name: "Ribereña Summer",
    slug: "riberenia-summer",
    image: "/images/cervezas/cerveza-2.png",
    description:
      "Cerveza artesanal refrescante de color amarillo pálido, ligera en aroma y cuerpo, con notas suaves de malta y lúpulo.",
    price: 1990,
    category: "cervezas",
    beer: {
      style: "Summer Ale",
      abv: 6,
      ibu: 16,
      color: "Amarillo pálido",
    },
  },
  {
    name: "Ribereña Pale Ale",
    slug: "riberenia-pale-ale",
    image: "/images/cervezas/cerveza-3.png",
    description:
      "Pale Ale artesanal de color ámbar cobrizo, cuerpo medio y notas tostadas y especiadas.",
    price: 1990,
    category: "cervezas",
    beer: {
      style: "Pale Ale",
      abv: 6,
      ibu: 16,
      color: "Ámbar cobrizo",
    },
  },
  {
    name: "Ribereña Scottish",
    slug: "riberenia-scottish",
    image: "/images/cervezas/cerveza-4.png",
    description:
      "Scottish Ale artesanal de color marrón rojizo, notas tostadas a caramelo y espuma cremosa.",
    price: 1990,
    category: "cervezas",
    beer: {
      style: "Scottish Ale",
      abv: 6,
      ibu: 16,
      color: "Marrón rojizo",
    },
  },

  // =========================
  // BARRILES
  // =========================
  {
    name: "Barril Ribereña Pilsen 20L",
    slug: "barril-riberenia-pilsen-20l",
    image: "/images/placeholder.png",
    description:
      "Barril de cerveza artesanal Ribereña Pilsen de 20 litros, ideal para eventos y celebraciones.",
    price: 89990,
    category: "barriles",
    beer: {
      style: "Pilsen",
      abv: 6,
      ibu: 20,
      color: "Amarillo pajizo",
    },
    format: "keg",
    volume: 20,
  },
  {
    name: "Barril Ribereña Scottish 20L",
    slug: "barril-riberenia-scottish-20l",
    image: "/images/placeholder.png",
    description:
      "Barril Scottish Ale artesanal de 20 litros, con notas tostadas y cuerpo balanceado.",
    price: 92990,
    category: "barriles",
    beer: {
      style: "Scottish Ale",
      abv: 6,
      ibu: 16,
      color: "Marrón rojizo",
    },
    format: "keg",
    volume: 20,
  },

  // =========================
  // VASOS
  // =========================
  {
    name: "Vaso Cervecero 500ml",
    slug: "vaso-cervecero-500ml",
    image: "/images/placeholder.png",
    description:
      "Vaso cervecero clásico de 500ml ideal para degustar cerveza artesanal.",
    price: 3990,
    category: "vasos-shoperos",
  },
  {
    name: "Chopera Ribereña 1L",
    slug: "chopera-riberenia-1l",
    image: "/images/placeholder.png",
    description: "Chopera de vidrio de 1 litro con diseño Ribereña.",
    price: 6990,
    category: "vasos-shoperos",
  },

  // =========================
  // PACKS
  // =========================
  {
    name: "Pack Cervecero Clásico",
    slug: "pack-cervecero-clasico",
    image: "/images/placeholder.png",
    description:
      "Pack especial con selección de cervezas artesanales Ribereña y vaso cervecero.",
    price: 11990,
    category: "packs",
    isBundle: true,
  },
  {
    name: "Pack Degustación Ribereña",
    slug: "pack-degustacion-riberena",
    image: "/images/placeholder.png",
    description:
      "Pack degustación con variedades seleccionadas de cerveza artesanal Ribereña.",
    price: 14990,
    category: "packs",
    isBundle: true,
  },
];
