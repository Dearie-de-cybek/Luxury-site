"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1920&q=90",
    alt: "Paddy editorial — white dress",
  },
  {
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=90",
    alt: "Paddy editorial — outerwear",
  },
  {
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1920&q=90",
    alt: "Paddy editorial — signature look",
  },
  {
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1920&q=90",
    alt: "Paddy editorial — atelier",
  },
];

const SLIDE_DURATION = 6; // seconds

// Circumference of countdown circle (r=10 → 2π×10 ≈ 62.83)
const CIRCUMFERENCE = 2 * Math.PI * 10;

export default function Hero() {
  const [current, setCurrent]     = useState(0);
  const [countKey, setCountKey]   = useState(0); // reset CSS animation
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const advance = useCallback(() => {
    setCurrent((p) => (p + 1) % SLIDES.length);
    setCountKey((k) => k + 1);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(advance, SLIDE_DURATION * 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [advance]);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-black select-none">

      {/* ── Carousel images ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Ken Burns inner — slow zoom while displayed */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.16 }}
            transition={{ duration: SLIDE_DURATION + 1.5, ease: "linear" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SLIDES[current].src}
              alt={SLIDES[current].alt}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none z-10" />

      {/* ── Circular countdown — top center ── */}
      <div className="absolute top-28 md:top-32 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <div className="relative w-7 h-7">
          <svg
            width="28" height="28" viewBox="0 0 28 28"
            className="-rotate-90 overflow-visible"
            aria-hidden
          >
            {/* Track */}
            <circle
              cx="14" cy="14" r="10"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
            />
            {/* Progress arc — keyed so CSS animation resets each slide */}
            <circle
              key={countKey}
              cx="14" cy="14" r="10"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={0}
              className="hero-countdown-arc"
              style={{ "--slide-duration": `${SLIDE_DURATION}s` } as React.CSSProperties}
            />
          </svg>

          {/* Slide index in center */}
          <span className="absolute inset-0 flex items-center justify-center text-[7px] font-mono text-white/60 leading-none rotate-90">
            {String(current + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Total count */}
        <span className="text-[7px] font-mono tracking-[0.4em] text-white/30 uppercase">
          / {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>

      {/* ── Explore CTA — bottom center ── */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20">
        <Link
          href="/spaces"
          className="group relative block text-white text-2xl md:text-4xl uppercase tracking-[0.45em] font-thin py-2 px-1"
          style={{ fontWeight: 100 }}
        >
          Explore
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
        </Link>
      </div>

      {/* Slide label — bottom left */}
      <AnimatePresence mode="wait">
        <motion.p
          key={`label-${current}`}
          className="absolute bottom-16 left-6 md:left-12 z-20 text-[8px] font-mono uppercase tracking-[0.45em] text-white/35"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {SLIDES[current].alt}
        </motion.p>
      </AnimatePresence>
    </section>
  );
}
