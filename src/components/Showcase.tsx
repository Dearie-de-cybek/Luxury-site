"use client";

import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null);

  // Scroll-driven parallax on the image
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  // Reveal animation on enter
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Parallax image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: imgY }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=90"
          alt="PADDY Signature Tote editorial"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </motion.div>

      {/* Content */}
      <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center text-center px-6 z-10 text-white">
        <motion.h2
          className="text-xl md:text-2xl uppercase tracking-[0.35em] font-thin mb-5"
          style={{ fontWeight: 100 }}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
        >
          The Signature Tote
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          <Link
            href="/spaces"
            className="border border-white py-3 px-8 text-[10px] md:text-xs uppercase tracking-[0.35em] font-light bg-transparent hover:bg-white hover:text-[#070709] transition-colors duration-400 cursor-pointer block"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
