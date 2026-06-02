"use client";

import Link from "next/link";

const services = [
  {
    label: "Book an Appointment",
    description: "Experience styling guidance in our private showroom.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Bespoke Personalization",
    description: "Customize items with embossed monograms or tailored detailing.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Collect in Store",
    description: "Reserve online and retrieve your selections from our flagship store.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Services() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full bg-white">
      {/* Title */}
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-[11px] uppercase tracking-[0.45em] font-light text-luxury-text">
          Aether Services
        </h2>
      </div>

      {/* Grid: 3 columns with spacious gaps, no borders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-8">
        {services.map((service, idx) => (
          <Link key={idx} href={service.href} className="group flex flex-col cursor-pointer">
            {/* Borderless Image Container */}
            <div className="overflow-hidden aspect-[4/5] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            
            {/* Label and Info Underneath */}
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
        ))}
      </div>
    </section>
  );
}
