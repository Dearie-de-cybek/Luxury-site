"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Hammer, Sun, Eye, Layers } from "lucide-react";

const philosophies = [
  {
    icon: Sun,
    title: "Celestial Illumination",
    description: "Architectural alignment calibrated with solar paths to harness organic light, casting dynamic ambient shadows that change throughout the day.",
  },
  {
    icon: Layers,
    title: "Structural Layering",
    description: "Layered spatial depth featuring glass, dark matte volcanic stone, and brushed bronze metals, evoking a feeling of suspended gravity.",
  },
  {
    icon: Hammer,
    title: "Bespoke Precision",
    description: "Every joint, edge, and transition meticulously hand-detailed by master craftsmen, maintaining strict alignment along 1px margins.",
  },
  {
    icon: Eye,
    title: "Visual Silence",
    description: "Removing visual noise to cultivate tranquility. Hidden wiring, flush doors, and borderless transitions define our spatial aesthetic.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 18,
    },
  },
} as const;

export default function CraftPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-luxury-bg pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        {/* Intro Section */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-luxury-border pb-12">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-luxury-accent font-medium mb-3 block">
              Our Workmanship
            </span>
            <h1 className="text-4xl md:text-6xl tracking-tighter leading-none font-light mb-6">
              The Philosophy of Craft
            </h1>
            <p className="text-luxury-text-muted text-base leading-relaxed font-light">
              We design not merely for structural utility, but to choreograph sensory experiences. Each space is a living sculpture crafted at the boundary of technology and human spirit.
            </p>
          </div>
          <div className="text-sm font-mono text-luxury-accent border border-luxury-accent/30 rounded-full px-5 py-2.5 bg-luxury-accent/5 backdrop-blur-md">
            Established MMXVIII
          </div>
        </div>

        {/* Philosophy Details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
          {philosophies.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group p-8 rounded-[2rem] bg-luxury-card border border-luxury-border/60 hover:border-luxury-accent/30 hover:bg-luxury-card/90 transition-all duration-500 relative overflow-hidden"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-luxury-bg border border-luxury-border p-4 rounded-2xl group-hover:border-luxury-accent/40 group-hover:text-luxury-accent transition-colors duration-500">
                    <Icon className="w-6 h-6 text-luxury-accent/80" />
                  </div>
                  <span className="text-xs font-mono text-luxury-text-muted">
                    0{idx + 1} //
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-light tracking-tight mb-4 group-hover:text-luxury-accent transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-luxury-text-muted text-sm md:text-base leading-relaxed font-light max-w-[45ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Material Showcase (Asymmetric Banner) */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-luxury-card border border-luxury-border rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-luxury-accent/5 to-transparent pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-accent font-medium">Materiality</span>
            <h2 className="text-3xl md:text-4xl tracking-tight font-light leading-tight">
              Selected Natural Substances & Sustainable Geometries
            </h2>
            <p className="text-luxury-text-muted text-sm md:text-base leading-relaxed font-light max-w-[55ch]">
              We source raw resources from sustainable reserves globally. Hand-picked volcanic slate, reclaimed solid oak timbers, and brass alloy accents chosen for their aging patina over centuries.
            </p>
          </div>

          <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-luxury-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
              alt="Raw luxury materials"
              className="w-full h-full object-cover grayscale opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
