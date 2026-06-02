"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Compass, Shield, Orbit, Activity, Compass as CompassIcon, Cpu } from "lucide-react";

// --- Archetype 1: Intelligent List (Memoized isolated component for performance) ---
// Simulates live scheduling/reordering of spatial materials based on environmental variables.
const IntelligentList = React.memo(function IntelligentList() {
  const [items, setItems] = useState([
    { id: "1", name: "Solar Heat Load Balancing", val: "Optimal", color: "text-emerald-400" },
    { id: "2", name: "Acoustic Attenuation Calibration", val: "Calibrating", color: "text-amber-400" },
    { id: "3", name: "Atmospheric Moisture Recovery", val: "Active", color: "text-blue-400" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        // Rotate items to simulate auto-sorting/reordering
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-3 h-full justify-center">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layoutId={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="flex items-center justify-between bg-luxury-bg/50 border border-luxury-border p-4 rounded-2xl backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-luxury-accent/50" />
              <span className="text-xs font-light text-luxury-text">{item.name}</span>
            </div>
            <span className={`text-[10px] font-mono uppercase tracking-wider ${item.color}`}>
              {item.val}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
});

// --- Archetype 2: Live Status with Overshoot spring popup (Isolated component) ---
const LiveStatus = React.memo(function LiveStatus() {
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowNotification(false);
      setTimeout(() => setShowNotification(true), 1500);
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col justify-between h-full relative">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-mono tracking-widest text-luxury-accent">LIVE TELEMETRY</span>
        <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">ONLINE</span>
        </div>
      </div>

      <div className="space-y-4 my-auto">
        <div className="flex items-end justify-between border-b border-luxury-border pb-2">
          <span className="text-xs text-luxury-text-muted font-light">Seismic Stability</span>
          <span className="text-sm font-mono text-luxury-text">99.982%</span>
        </div>
        <div className="flex items-end justify-between border-b border-luxury-border pb-2">
          <span className="text-xs text-luxury-text-muted font-light">Solar Tracking</span>
          <span className="text-sm font-mono text-luxury-text">Active [Auto]</span>
        </div>
      </div>

      {/* Overshoot Spring Notification Card */}
      <div className="h-12 relative overflow-visible">
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: "spring", stiffness: 160, damping: 15 }} // Overshoot feel
              className="absolute left-0 bottom-0 right-0 bg-luxury-accent/10 border border-luxury-accent/20 px-4 py-2.5 rounded-xl flex items-center justify-between shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-luxury-accent" />
                <span className="text-[10px] uppercase tracking-wider text-luxury-text font-light">Wind Shear Calibrated</span>
              </div>
              <span className="text-[9px] font-mono text-luxury-accent">0.02s ago</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

// --- Archetype 3: Wide Data Stream (Infinite Horizontal Carousel) ---
const WideDataStream = React.memo(function WideDataStream() {
  const coordinates = [
    "LAT: 35.6762 N // LON: 139.6503 E",
    "LAT: 46.2044 N // LON: 6.1432 E",
    "LAT: 64.1466 N // LON: 21.9426 W",
    "LAT: 37.7749 N // LON: 122.4194 W",
    "LAT: 25.0330 N // LON: 121.5654 E",
    "LAT: 51.5074 N // LON: 0.1278 W",
  ];

  return (
    <div className="w-full overflow-hidden relative py-3 bg-luxury-bg/30 border-y border-luxury-border/60">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
        className="flex gap-16 whitespace-nowrap w-[200%]"
      >
        {/* Double array for seamless loop */}
        {[...coordinates, ...coordinates].map((coord, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <Orbit className="w-3 h-3 text-luxury-accent/50" />
            <span className="text-[10px] font-mono tracking-[0.2em] text-luxury-text-muted">
              {coord}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
});

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
      {/* Title block outside bento cards per Bento 2.0 instructions */}
      <div className="mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-luxury-accent font-medium mb-3 block">
          Spatial Anthology
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tighter leading-none">
          Motion-Engine Bento Showcase
        </h2>
      </div>

      {/* Bento Grid: Row 1 (3 cols) | Row 2 (2 cols 70/30) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Card 1: Intelligent List (4 cols) */}
        <div className="md:col-span-4 bg-luxury-card border border-luxury-border rounded-[2.5rem] p-8 min-h-[300px] flex flex-col justify-between hover:border-luxury-border-hover transition-colors duration-500 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent">ATMOSPHERIC OPTIMIZER</span>
            <Cpu className="w-4 h-4 text-luxury-accent/50" />
          </div>
          <div className="flex-1">
            <IntelligentList />
          </div>
          <div className="mt-4 pt-4 border-t border-luxury-border/60">
            <p className="text-[10px] text-luxury-text-muted font-light">Real-time load sorting based on ambient temperature and light patterns.</p>
          </div>
        </div>

        {/* Card 2: Main Project Visual Highlight (8 cols) */}
        <div className="md:col-span-8 group cursor-pointer relative bg-luxury-card border border-luxury-border rounded-[2.5rem] overflow-hidden min-h-[300px] flex flex-col justify-between hover:border-luxury-border-hover transition-colors duration-500 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]">
          {/* visual image background usingPicsum placeholder */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80"
            alt="Signature space highlight"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-60 group-hover:scale-[1.02] transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg/95 via-transparent to-transparent pointer-events-none" />

          {/* Top badge */}
          <div className="p-8 z-10 flex justify-between items-start">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent uppercase">Signature Environment</span>
            <span className="bg-luxury-bg/85 border border-luxury-border p-2.5 rounded-full backdrop-blur-md">
              <CompassIcon className="w-4 h-4 text-luxury-accent" />
            </span>
          </div>

          {/* Bottom details */}
          <div className="p-8 z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-widest text-luxury-accent">Project 08</span>
              <h3 className="text-2xl font-light tracking-tight text-luxury-text mt-1">The Solstice Observatory</h3>
              <p className="text-xs text-luxury-text-muted mt-1 uppercase tracking-wider">Lofoten, Norway &bull; Built 2025</p>
            </div>
            <div className="bg-luxury-accent/20 text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg p-3.5 rounded-full transition-colors duration-300">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Card 3: Wide Data Stream (12 cols) */}
        <div className="md:col-span-12 bg-luxury-card border border-luxury-border rounded-[2.5rem] py-6 px-8 flex flex-col justify-center gap-4 hover:border-luxury-border-hover transition-colors duration-500 shadow-[0_15px_30px_rgba(0,0,0,0.15)]">
          <div className="flex justify-between items-center px-2">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent">GLOBAL COORDINATE BROADCAST</span>
            <span className="text-[9px] font-mono text-luxury-text-muted">35,000 KM ORBIT</span>
          </div>
          <WideDataStream />
        </div>

        {/* Card 4: Secondary Project visual (8 cols) */}
        <div className="md:col-span-8 group cursor-pointer relative bg-luxury-card border border-luxury-border rounded-[2.5rem] overflow-hidden min-h-[300px] flex flex-col justify-between hover:border-luxury-border-hover transition-colors duration-500 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]">
          {/* visual image background usingPicsum placeholder */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80"
            alt="Secondary space showcase"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-60 group-hover:scale-[1.02] transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg/95 via-transparent to-transparent pointer-events-none" />

          {/* Top badge */}
          <div className="p-8 z-10 flex justify-between items-start">
            <span className="text-[10px] font-mono tracking-widest text-luxury-accent uppercase">Under Construction</span>
            <span className="bg-luxury-bg/85 border border-luxury-border p-2.5 rounded-full backdrop-blur-md">
              <Orbit className="w-4 h-4 text-luxury-accent" />
            </span>
          </div>

          {/* Bottom details */}
          <div className="p-8 z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-widest text-luxury-accent">Project 11</span>
              <h3 className="text-2xl font-light tracking-tight text-luxury-text mt-1">Helios Atrium Loft</h3>
              <p className="text-xs text-luxury-text-muted mt-1 uppercase tracking-wider">Kyoto, Japan &bull; Est. Completion 2027</p>
            </div>
            <div className="bg-luxury-accent/20 text-luxury-accent hover:bg-luxury-accent hover:text-luxury-bg p-3.5 rounded-full transition-colors duration-300">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Card 5: Live Telemetry status (4 cols) */}
        <div className="md:col-span-4 bg-luxury-card border border-luxury-border rounded-[2.5rem] p-8 min-h-[300px] hover:border-luxury-border-hover transition-colors duration-500 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)]">
          <LiveStatus />
        </div>

      </div>
    </section>
  );
}
