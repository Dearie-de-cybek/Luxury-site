"use client";

import Link from "next/link";

const categories = [
  {
    label: "Ready-to-Wear",
    href: "/spaces", // Placeholder links
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "Leather Bags",
    href: "/spaces",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "Designer Footwear",
    href: "/spaces",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "Fine Accessories",
    href: "/spaces",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Categories() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full bg-white">
      {/* Title */}
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-[11px] uppercase tracking-[0.45em] font-light text-luxury-text">
          Shop by Category
        </h2>
      </div>

      {/* Grid: 4 columns on desktop, 2 on tablet, 1 on mobile with wider gaps to avoid boxiness */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10 lg:gap-8">
        {categories.map((cat, idx) => (
          <Link key={idx} href={cat.href} className="group flex flex-col cursor-pointer">
            {/* Borderless and Sharp Rectangular Image Container */}
            <div className="overflow-hidden aspect-[3/4] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            
            {/* Category Name Underneath */}
            <div className="mt-5 text-center md:text-left">
              <span className="inline-block relative text-[10px] uppercase tracking-[0.3em] font-light text-luxury-text pb-1">
                {cat.label}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
