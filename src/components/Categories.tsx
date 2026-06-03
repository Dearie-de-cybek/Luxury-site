"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    label: "Ready-to-Wear",
    href: "/spaces",
    // model wearing full editorial outfit
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=90",
  },
  {
    label: "Leather Bags",
    href: "/spaces",
    // structured luxury handbag on marble surface
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=90",
  },
  {
    label: "Designer Footwear",
    href: "/spaces",
    // black heels on dark editorial background
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=90",
  },
  {
    label: "Fine Accessories",
    href: "/spaces",
    // gold jewelry / rings close-up
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=90",
  },
];

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.65,
      ease: EASE,
    },
  }),
};

export default function Categories() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
      {/* Title */}
      <motion.div
        className="mb-16 text-center md:text-left"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        <h2 className="text-[11px] uppercase tracking-[0.45em] font-light text-luxury-text">
          Shop by Category
        </h2>
      </motion.div>

      {/* Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10 lg:gap-8"
      >
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.label}
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Link href={cat.href} className="group flex flex-col cursor-pointer">
              {/* Image — hover scale + subtle brightness lift */}
              <div className="overflow-hidden aspect-[3/4] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Vignette overlay fades on hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 pointer-events-none" />
              </div>

              {/* Label */}
              <div className="mt-5 text-center md:text-left">
                <span className="inline-block relative text-[10px] uppercase tracking-[0.3em] font-light text-luxury-text pb-1">
                  {cat.label}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
