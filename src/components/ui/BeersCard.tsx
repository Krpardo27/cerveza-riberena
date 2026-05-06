"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/src/generated/prisma/client";
import { FiEye, FiPlus } from "react-icons/fi";
import { FiTag } from "react-icons/fi";

type Props = {
  prod: Product;
};

export default function BeersCard({ prod }: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.25 }}
      className="group bg-white border border-zinc-100 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition"
    >
      <h1>prueba</h1>
      {/* IMAGE */}

      <div className="relative h-64 bg-zinc-50 flex items-center justify-center overflow-hidden">
        <Image
          src={prod.image}
          alt={prod.name}
          fill
          className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
        />

        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button className="bg-white text-zinc-900 p-3 rounded-full shadow-md hover:scale-110 transition">
            <FiEye size={18} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col flex-1">

        {/* NAME */}
        <h3 className="font-bebas text-xl uppercase text-zinc-900 leading-tight">
          {prod.name}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-xs text-zinc-500 mt-2 line-clamp-2">
          {prod.description}
        </p>

        {/* FOOTER */}
        <div className="mt-auto pt-5 flex items-center justify-between">

          {/* PRICE */}
          <div className="flex items-center gap-2 text-amber-600">
            <FiTag size={14} />
            <span className="text-2xl font-bebas">
              ${prod.basePrice.toLocaleString("es-CL")}
            </span>
          </div>

          {/* ACTION */}
          <button className="flex items-center gap-2 bg-zinc-900 text-white text-xs px-4 py-2 rounded-full hover:bg-amber-600 transition">
            <FiPlus size={14} />
            Agregar
          </button>

        </div>
      </div>
    </motion.div>
  );
}