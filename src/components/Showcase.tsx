"use client";

import Link from "next/link";

export default function Showcase() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden bg-white">
      {/* Full-width Image */}
      <div className="absolute inset-0 w-full h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1920&q=85"
          alt="AETHER Signature Leather Handbag"
          className="w-full h-full object-cover"
        />
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center text-center px-6 z-10 text-white">
        <h2 
          className="text-xl md:text-2xl uppercase tracking-[0.35em] font-thin mb-5"
          style={{ fontWeight: 100 }}
        >
          The Signature Tote
        </h2>
        
        <Link
          href="/spaces" // Placeholder routing
          className="border border-white rounded-none py-3 px-8 text-[10px] md:text-xs uppercase tracking-[0.35em] font-light bg-transparent hover:bg-white hover:text-[#070709] transition-all duration-400 cursor-pointer block"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
