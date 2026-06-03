"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    label: "Book an Appointment",
    description: "Experience styling guidance in our private showroom.",
    href: "/contact",
    // inside a luxury fashion boutique — hanging garments, editorial store light
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=90",
  },
  {
    label: "Bespoke Personalization",
    description: "Customize items with embossed monograms or tailored detailing.",
    href: "/contact",
    // close-up artisan craft / embroidery / tailoring detail
    image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=800&q=90",
  },
  {
    label: "Collect in Store",
    description: "Reserve online and retrieve your selections from our flagship store.",
    href: "/contact",
    // white-glove luxury retail — immaculate boutique counter
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=90",
  },
];

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: EASE,
    },
  }),
};

export default function Services() {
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
          Paddy Services
        </h2>
      </motion.div>

      {/* Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-8"
      >
        {services.map((service, idx) => (
          <motion.div
            key={service.label}
            custom={idx}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Link href={service.href} className="group flex flex-col cursor-pointer">
              {/* Image */}
              <div className="overflow-hidden aspect-[4/5] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.label}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 pointer-events-none" />
              </div>

              {/* Label + description */}
              <div className="mt-5 text-center md:text-left">
                <span className="inline-block relative text-[10px] uppercase tracking-[0.3em] font-light text-luxury-text pb-1">
                  {service.label}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
                </span>
                <p className="mt-2 text-[9px] tracking-[0.15em] font-light text-luxury-text-muted leading-relaxed uppercase">
                  {service.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
