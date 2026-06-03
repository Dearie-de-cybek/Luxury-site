"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Instagram, Pinterest, Twitter, Youtube } from "iconoir-react";

/* ── Social links ─────────────────────────────────────────── */
const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: <Instagram className="w-4 h-4" />,
  },
  {
    label: "Pinterest",
    href: "#",
    icon: <Pinterest className="w-4 h-4" />,
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: <Twitter className="w-4 h-4" />,
  },
  {
    label: "YouTube",
    href: "#",
    icon: <Youtube className="w-4 h-4" />,
  },
  {
    label: "LinkedIn",
    href: "#",
    // LinkedIn not in iconoir — inline SVG
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM5 10a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9Zm5 0a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v.5c.53-.7 1.4-1.5 2.75-1.5C18.43 9 20 10.57 20 13.5V19a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-5c0-1.38-.62-2-1.5-2s-1.5.62-1.5 2v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-9Z" />
      </svg>
    ),
  },
];

/* ── Nav columns ─────────────────────────────────────────── */
const navColumns = [
  {
    heading: "Index",
    links: [
      { label: "Home", href: "/" },
      { label: "Spaces", href: "/spaces" },
      { label: "Craft", href: "/craft" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Book Appointment", href: "/contact" },
      { label: "Bespoke Personalization", href: "/contact" },
      { label: "In-Store Collection", href: "/contact" },
      { label: "Atelier Consultations", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
      { label: "Cookie Settings", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
  },
];

/* ── Animated blob ───────────────────────────────────────── */
function Blob({
  size,
  startX,
  startY,
  endX,
  endY,
  duration,
  delay = 0,
}: {
  size: number;
  startX: string;
  startY: string;
  endX: string;
  endY: string;
  duration: number;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 70%)",
        filter: `blur(${Math.round(size * 0.22)}px)`,
        top: startY,
        left: startX,
      }}
      animate={{
        left: [startX, endX, startX],
        top: [startY, endY, startY],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* ── Footer ──────────────────────────────────────────────── */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white overflow-hidden">

      {/* ── Animated glassmorphic blobs ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Blob size={600} startX="-10%" startY="10%"  endX="60%"  endY="40%"  duration={22} />
        <Blob size={400} startX="70%"  startY="-5%"  endX="5%"   endY="55%"  duration={28} delay={4} />
        <Blob size={300} startX="40%"  startY="60%"  endX="85%"  endY="5%"   duration={18} delay={8} />
      </div>

      {/* ── All content above blobs ── */}
      <div className="relative z-10">

        {/* Newsletter strip */}
        <div className="border-b border-white/10 py-14 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-2">
              <p className="text-[9px] uppercase tracking-[0.55em] text-white/40 font-mono">
                Newsletter
              </p>
              <p className="text-sm md:text-base font-light tracking-[0.15em] text-white">
                Receive curated dispatches from Paddy Atelier.
              </p>
            </div>

            {subscribed ? (
              <p className="text-[10px] uppercase tracking-[0.4em] font-mono text-white/50">
                You are now subscribed. Thank you.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-end gap-6 w-full md:max-w-[460px]"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-grow bg-transparent border-b border-white/30 pb-2.5 text-[11px] uppercase tracking-[0.25em] font-light text-white placeholder:text-white/30 outline-none focus:border-white/70 transition-colors duration-500"
                />
                <button
                  type="submit"
                  className="text-[10px] uppercase tracking-[0.5em] font-light text-white/70 hover:text-white transition-colors duration-300 whitespace-nowrap pb-2.5"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main grid */}
        <div className="py-16 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-14 md:gap-8">

            {/* Brand block */}
            <div className="col-span-2 space-y-8">
              <Link
                href="/"
                className="text-2xl font-light tracking-[0.4em] text-white hover:text-white/70 transition-colors duration-300 block"
              >
                PADDY
              </Link>
              <p className="text-xs font-light text-white/60 leading-[2.2] tracking-[0.2em] uppercase max-w-[26ch]">
                Haute spatial design &amp; bespoke wardrobe<br />for the modern vanguard.
              </p>
              <a
                href="mailto:office@paddy.luxury"
                className="text-[10px] font-mono text-white/50 hover:text-white/80 transition-colors duration-300 tracking-widest block"
              >
                office@paddy.luxury
              </a>

              {/* Social icons row */}
              <div className="flex items-center gap-5 pt-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Nav columns */}
            {navColumns.map((col) => (
              <div key={col.heading} className="space-y-6">
                <h4 className="text-[9px] uppercase tracking-[0.55em] text-white/40 font-mono">
                  {col.heading}
                </h4>
                <ul className="space-y-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="text-[11px] uppercase tracking-[0.2em] font-light text-white/70 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-[11px] uppercase tracking-[0.2em] font-light text-white/70 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Connect column — icons + labels */}
            <div className="space-y-6">
              <h4 className="text-[9px] uppercase tracking-[0.55em] text-white/40 font-mono">
                Connect
              </h4>
              <ul className="space-y-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-light text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-white/40 group-hover:text-white/80 transition-colors duration-300">
                        {s.icon}
                      </span>
                      {s.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity ml-auto" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Region bar */}
        <div className="border-t border-white/10 py-5 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[9px] font-mono uppercase tracking-[0.45em] text-white/40">
                Global Bureau
              </span>
              <span className="text-white/20 text-xs">·</span>
              <span className="text-[9px] font-mono text-white/40 tracking-widest">
                Rue du Rhône 30, Geneva
              </span>
              <span className="text-white/20 text-xs hidden md:inline">·</span>
              <span className="text-[9px] font-mono text-white/40 tracking-widest hidden md:inline">
                Minato-ku, Tokyo
              </span>
            </div>
            <button className="flex items-center gap-2 text-[9px] font-mono uppercase tracking-[0.4em] text-white/40 hover:text-white/70 transition-colors duration-300">
              <span className="w-3.5 h-3.5 rounded-full border border-white/30 flex items-center justify-center text-[6px] leading-none">
                ◎
              </span>
              EN / Global
            </button>
          </div>
        </div>

        {/* Legal bar */}
        <div className="border-t border-white/[0.06] py-5 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/30">
              © {currentYear} Paddy Spaces. All Rights Reserved.
            </span>
            <div className="flex items-center gap-6">
              {["Privacy", "Legal", "Accessibility"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/30 hover:text-white/60 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
