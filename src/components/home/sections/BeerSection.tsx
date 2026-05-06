"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import BeersCard, { type BeerCardProduct } from "../../ui/BeersCard";

export type CategoryWithProducts = {
  id: string;
  slug: string;
  name: string;
  image: string;
  products: BeerCardProduct[];
};

type Props = {
  categories: CategoryWithProducts[];
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function BeersSection({ categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0]?.slug ?? ""
  );

  const selected = categories.find(
    (c) => c.slug === selectedCategory
  );

  const filteredProducts = selected?.products || [];

  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-amber-100/70 via-amber-50/40 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-zinc-200/40 blur-3xl" />

      <div className="container relative mx-auto px-6">

        {/* HEADER */}
        <header className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
            Catalogo artesanal
          </p>
          <h2 className="mb-4 font-bebas text-6xl uppercase tracking-wide text-zinc-900 sm:text-7xl">
            Nuestra Cava 🍻
          </h2>
          <div className="mx-auto h-1 w-28 rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-amber-300" />
        </header>

        {/* CATEGORÍAS */}
        <div className="mb-14 flex flex-wrap justify-center gap-4 sm:gap-6">
          {categories.map((cat) => (
            <motion.button
              key={cat.slug}
              type="button"
              aria-pressed={selectedCategory === cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              whileTap={{ scale: 0.98 }}
              className={`group relative flex h-44 w-36 flex-col items-center justify-center rounded-3xl border p-5 transition-all duration-300 sm:w-40
  ${selectedCategory === cat.slug
                  ? "z-10 scale-105 border-amber-400 bg-white shadow-[0_16px_28px_-18px_rgba(146,64,14,0.55)]"
                  : "border-zinc-200/90 bg-white/70 hover:-translate-y-0.5 hover:border-amber-200 hover:bg-white"
                }`}
            >
              <div className="absolute inset-x-5 top-3 h-16 rounded-2xl bg-gradient-to-b from-amber-100/70 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="relative mb-3 h-20 w-20">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="80px"
                  className={`object-contain transition-all duration-300 ${selectedCategory === cat.slug
                    ? "scale-110"
                    : "opacity-70 group-hover:opacity-100"
                    }`}
                />
              </div>

              <span
                className={`font-bebas text-xl uppercase tracking-wide transition ${selectedCategory === cat.slug
                  ? "text-amber-700"
                  : "text-zinc-500 group-hover:text-zinc-900"
                  }`}
              >
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* PRODUCTS GRID (CORRECTO) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredProducts.map((prod) => (
              <BeersCard key={prod.id} prod={prod} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <div className="mx-auto max-w-xl rounded-3xl border border-amber-200/70 bg-white/80 px-6 py-12 text-center shadow-[0_10px_30px_-24px_rgba(0,0,0,0.45)] backdrop-blur">
            <p className="font-bebas text-3xl uppercase tracking-wide text-zinc-900">
              Estamos preparando algo nuevo
            </p>
            <p className="mt-2 text-sm text-zinc-600">
              Pronto tendremos novedades en esta categoria.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}