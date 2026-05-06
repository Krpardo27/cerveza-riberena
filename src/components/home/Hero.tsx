"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HERO_SLIDES = [
  {
    id: 1,
    title: "Cerveza Artesanal",
    subtitle: "Directo del barril a tu chop",
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=1600",
  },
  {
    id: 2,
    title: "Selección Premium",
    subtitle: "Licores del mundo en un solo lugar",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1600",
  },
  {
    id: 3,
    title: "Craft Beer Experience",
    subtitle: "Sabores intensos y únicos",
    image:
      "https://images.unsplash.com/photo-1471421298428-1513ab720a8e?q=80&w=1600",
  },
  {
    id: 4,
    title: "Chop Helado",
    subtitle: "La mejor cerveza bien fría",
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1600",
  },
];

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-zinc-900" ref={emblaRef}>
      <div className="flex h-full">
        {HERO_SLIDES.map((slide) => (
          <div key={slide.id} className="relative flex-[0_0_100%] h-full min-w-0">
            {/* Imagen de fondo con Overlay */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={slide.id === 1}
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

            {/* Contenido Texto */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="font-bebas text-7xl md:text-9xl text-white tracking-tighter"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-sans text-amber-500 text-xl md:text-2xl uppercase font-black tracking-widest mt-4"
              >
                {slide.subtitle}
              </motion.p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 px-8 py-4 bg-white text-zinc-900 font-bebas text-xl tracking-widest hover:bg-amber-500 transition-colors rounded-sm"
              >
                Ver Carta Online
              </motion.button>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1 transition-all rounded-full ${selectedIndex === i
                ? "w-10 bg-amber-500"
                : "w-6 bg-white/30"
              }`}
          />
        ))}
      </div>
    </section>
  );
}