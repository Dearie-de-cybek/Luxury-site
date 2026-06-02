"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, Compass, Shield, Maximize2 } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "The Obsidian Pavilion",
    location: "Sifnos, Greece",
    area: "420 sqm",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Aurelia Residence",
    location: "Geneva, Switzerland",
    area: "650 sqm",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Nova Horizon Loft",
    location: "Tokyo, Japan",
    area: "310 sqm",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Elysium Canopy",
    location: "Reykjavik, Iceland",
    area: "540 sqm",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
} as const;

export default function SpacesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-luxury-bg pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        {/* Intro */}
        <div className="mb-16 md:mb-24 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-luxury-accent font-medium mb-3"
          >
            Exquisite Portfolios
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl tracking-tighter leading-none font-light mb-6"
          >
            Bespoke Spatial Architecture
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-text-muted text-base md:text-lg leading-relaxed font-light max-w-[60ch]"
          >
            A curated anthology of architectural landmarks, where form transcends function to manifest weightless environments and timeless proportions.
          </motion.p>
        </div>

        {/* Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group cursor-pointer relative"
            >
              {/* Image Frame */}
              <div className="overflow-hidden rounded-[2rem] bg-luxury-card border border-luxury-border aspect-[4/5] relative mb-6 transition-colors duration-500 group-hover:border-luxury-border-hover">
                {/* Visual image placeholder using standard Picsum URL */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Glassmorphic Project Overlay (Only on hover, smooth fade) */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <div className="w-full flex justify-between items-end backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-[1.5rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-luxury-accent">Specification</span>
                      <div className="flex gap-4 mt-2 text-xs text-luxury-text-muted">
                        <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-luxury-accent" /> {project.location}</span>
                        <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5 text-luxury-accent" /> {project.area}</span>
                      </div>
                    </div>
                    <div className="bg-luxury-accent/20 text-luxury-accent p-3 rounded-full hover:bg-luxury-accent hover:text-luxury-bg transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Info (Always Visible below cards per Bento/Gallery guidelines) */}
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-light tracking-tight group-hover:text-luxury-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-luxury-text-muted mt-1 uppercase tracking-wider">
                    {project.location} &bull; {project.area}
                  </p>
                </div>
                <div className="text-xs font-mono text-luxury-accent/60 group-hover:text-luxury-accent transition-colors duration-300 pt-1">
                  [ 0{idx + 1} ]
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
