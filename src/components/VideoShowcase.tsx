"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Video autoplay was blocked by the browser. Interaction required.", err);
      });
    }
  }, []);

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden bg-white">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          defaultMuted={true}
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="/demo.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      </div>

      {/* Content Overlay close to the bottom */}
      <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center text-center px-6 z-10 text-white">
        <h2 
          className="text-xl md:text-2xl uppercase tracking-[0.35em] font-thin mb-5"
          style={{ fontWeight: 100 }}
        >
          The Summer Collection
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
