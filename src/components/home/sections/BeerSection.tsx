"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import BeersCard from "../../ui/BeersCard";
import { Category, Product } from "@/src/generated/prisma/client";

type CategoryWithProducts = Category & {
  products: Product[];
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
    categories[0]?.slug
  );

  const selected = categories.find(
    (c) => c.slug === selectedCategory
  );

  const filteredProducts = selected?.products || [];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">

        {/* HEADER */}
        <header className="text-center mb-16">
          <h2 className="text-amber-500 font-black text-5xl uppercase tracking-tighter italic mb-4">
            Nuestra Cava 🍻
          </h2>
          <div className="h-1 w-24 bg-amber-600 mx-auto rounded-full" />
        </header>

        {/* CATEGORÍAS */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`relative group flex flex-col items-center justify-center p-6 rounded-3xl transition-all duration-300 transform
  w-40 h-44
  ${selectedCategory === cat.slug
                  ? "bg-white shadow-md border-2 border-amber-500 scale-110 z-10"
                  : "bg-white/50 border border-zinc-200 hover:bg-white hover:scale-105"
                }`}
            >
              <div className="relative w-20 h-20 mb-4">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className={`object-contain transition-all duration-300 ${selectedCategory === cat.slug
                    ? "scale-110"
                    : "opacity-60 group-hover:opacity-100"
                    }`}
                />
              </div>

              <span
                className={`font-bebas text-lg transition ${selectedCategory === cat.slug
                  ? "text-amber-600"
                  : "text-zinc-400 group-hover:text-zinc-900"
                  }`}
              >
                {cat.name}
              </span>
            </button>
          ))}
        </div>

        {/* PRODUCTS GRID (CORRECTO) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}   
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredProducts.map((prod) => (
              <BeersCard key={prod.id} prod={prod} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <p className="text-zinc-500 text-center py-20 italic">
            Pronto tendremos novedades en esta categoría...
          </p>
        )}

      </div>
    </section>
  );
}