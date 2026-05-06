"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiEye, FiPlus, FiTag } from "react-icons/fi";

export type BeerCardProduct = {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrice: number;
};

type Props = {
  prod: BeerCardProduct;
  onPreview?: (product: BeerCardProduct) => void;
  onAdd?: (product: BeerCardProduct) => void;
};

const clpPriceFormatter = new Intl.NumberFormat("es-CL");

export default function BeersCard({ prod, onPreview, onAdd }: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -6 }}
      className="group relative isolate overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50 via-white to-white shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-20px_rgba(120,53,15,0.45)]"
    >
      <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-amber-300/30 blur-2xl transition duration-500 group-hover:bg-amber-400/35" />

      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-100 via-zinc-50 to-amber-50/50">
        <Image
          src={prod.image}
          alt={prod.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-7 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-1"
        />

        {/* Quick action overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 opacity-0 transition duration-300 group-hover:bg-zinc-950/10 group-hover:opacity-100">
          <button
            type="button"
            aria-label={`Ver ${prod.name}`}
            onClick={() => onPreview?.(prod)}
            className="rounded-full bg-white p-3 text-zinc-900 shadow-lg transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <FiEye size={18} />
          </button>
        </div>

        <div className="absolute left-4 top-4 rounded-full border border-amber-300/70 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-700 backdrop-blur-sm">
          Seleccion Ribereña
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5">

        {/* NAME */}
        <h3 className="font-bebas text-[1.7rem] uppercase leading-none tracking-wide text-zinc-900">
          {prod.name}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
          {prod.description || "Sin descripcion disponible."}
        </p>

        {/* FOOTER */}
        <div className="mt-auto flex items-center justify-between pt-6">

          {/* PRICE */}
          <div className="flex items-center gap-2 text-amber-700">
            <FiTag size={15} />
            <span className="font-bebas text-3xl leading-none">
              ${clpPriceFormatter.format(prod.basePrice)}
            </span>
          </div>

          {/* ACTION */}
          <button
            type="button"
            aria-label={`Agregar ${prod.name}`}
            onClick={() => onAdd?.(prod)}
            className="flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <FiPlus size={14} />
            Agregar
          </button>

        </div>
      </div>
    </motion.div>
  );
}