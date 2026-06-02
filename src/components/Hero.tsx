"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-white">
      {/* Fullscreen visual image container */}
      <div className="absolute inset-0 w-full h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury fashion model showcase"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay to enhance text readability */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Even larger and thinner Explore button with hover underline */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10">
        <Link
          href="/spaces"
          className="group relative text-white text-2xl md:text-4xl uppercase tracking-[0.45em] font-thin py-2 px-1 cursor-pointer block"
          style={{ fontWeight: 100 }}
        >
          Explore
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
        </Link>
      </div>
    </section>
  );
}
