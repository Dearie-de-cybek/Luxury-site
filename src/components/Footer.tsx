"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Instagram, Pinterest, Twitter, Youtube } from "iconoir-react";

/* ── Social config ───────────────────────────────────────── */
const socials = [
  { label: "Instagram",  href: "#", icon: <Instagram className="w-[18px] h-[18px]" /> },
  { label: "Pinterest",  href: "#", icon: <Pinterest  className="w-[18px] h-[18px]" /> },
  { label: "Twitter / X",href: "#", icon: <Twitter    className="w-[18px] h-[18px]" /> },
  { label: "YouTube",    href: "#", icon: <Youtube    className="w-[18px] h-[18px]" /> },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.94 5a2 2 0 1 1-4-.002A2 2 0 0 1 6.94 5ZM7 8.48H3V21h4V8.48ZM13.32 8.48H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48Z" />
      </svg>
    ),
  },
];

/* ── Nav columns ─────────────────────────────────────────── */
const navColumns = [
  {
    heading: "Index",
    links: [
      { label: "Home",    href: "/" },
      { label: "Spaces",  href: "/spaces" },
      { label: "Craft",   href: "/craft" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Book Appointment",      href: "/contact" },
      { label: "Bespoke Personalization", href: "/contact" },
      { label: "In-Store Collection",   href: "/contact" },
      { label: "Atelier Consultations", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use",   href: "#" },
      { label: "Cookie Settings",href: "#" },
      { label: "Accessibility",  href: "#" },
    ],
  },
];

/* ── Footer ──────────────────────────────────────────────── */
export default function Footer() {
  const [email, setEmail]         = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{ background: "#080808" }}
    >
      {/* ── Glassmorphic blobs ─────────────────────────────── */}
      {/* Blob 1 — large, drifts left → right */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 700,
          height: 700,
          top: "15%",
          left: "-15%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 45%, transparent 70%)",
          filter: "blur(72px)",
        }}
        animate={{ x: [0, 1000, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Blob 2 — medium, drifts right → left, delayed */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          top: "-5%",
          right: "-10%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ x: [0, -800, 0], y: [0, 120, 0] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Blob 3 — small accent, floats in middle */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 380,
          height: 380,
          bottom: "8%",
          left: "28%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 65%)",
          filter: "blur(50px)",
        }}
        animate={{ x: [0, 300, -200, 0], y: [0, -80, 40, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
      />

      {/* ── Glass surface layer ─────────────────────────────── */}
      {/* thin top edge shine */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* ── Content (z above blobs) ─────────────────────────── */}
      <div className="relative z-10">

        {/* Newsletter */}
        <div className="border-b border-white/[0.08] py-14 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-2">
              <p className="text-[9px] uppercase tracking-[0.55em] text-white/50 font-mono">
                Newsletter
              </p>
              <p className="text-sm md:text-[15px] font-light tracking-[0.12em] text-white/90">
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
                  className="flex-grow bg-transparent border-b border-white/25 pb-2.5 text-[11px] uppercase tracking-[0.25em] font-light text-white placeholder:text-white/30 outline-none focus:border-white/70 transition-colors duration-500"
                />
                <button
                  type="submit"
                  className="text-[10px] uppercase tracking-[0.5em] font-light text-white/60 hover:text-white transition-colors duration-300 whitespace-nowrap pb-2.5"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main grid */}
        <div className="py-16 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-6 gap-14 md:gap-8">

            {/* Brand block */}
            <div className="col-span-2 space-y-8">
              <Link
                href="/"
                className="text-2xl font-light tracking-[0.4em] text-white hover:text-white/70 transition-colors duration-300 block"
              >
                PADDY
              </Link>
              <p className="text-xs font-light text-white/65 leading-[2.2] tracking-[0.18em] uppercase max-w-[26ch]">
                Haute spatial design &amp; bespoke wardrobe<br />for the modern vanguard.
              </p>
              <a
                href="mailto:office@paddy.luxury"
                className="text-[10px] font-mono text-white/50 hover:text-white/80 transition-colors duration-300 tracking-widest block"
              >
                office@paddy.luxury
              </a>

              {/* Social icon strip */}
              <div className="flex items-center gap-5 pt-1">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-white/45 hover:text-white transition-colors duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Nav columns */}
            {navColumns.map((col) => (
              <div key={col.heading} className="space-y-6">
                <h4 className="text-[9px] uppercase tracking-[0.55em] text-white/45 font-mono">
                  {col.heading}
                </h4>
                <ul className="space-y-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="text-[11px] uppercase tracking-[0.2em] font-light text-white/65 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-[11px] uppercase tracking-[0.2em] font-light text-white/65 hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Connect column */}
            <div className="space-y-6">
              <h4 className="text-[9px] uppercase tracking-[0.55em] text-white/45 font-mono">
                Connect
              </h4>
              <ul className="space-y-[14px]">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-light text-white/65 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-white/45 group-hover:text-white/90 transition-colors duration-300 shrink-0">
                        {s.icon}
                      </span>
                      {s.label}
                      <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-60 transition-opacity shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Region bar */}
        <div className="border-t border-white/[0.08] py-5 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[9px] font-mono uppercase tracking-[0.45em] text-white/45">
                Global Bureau
              </span>
              <span className="text-white/20">·</span>
              <span className="text-[9px] font-mono text-white/40 tracking-widest">
                Rue du Rhône 30, Geneva
              </span>
              <span className="text-white/20 hidden md:inline">·</span>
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
        <div className="border-t border-white/[0.05] py-5 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/35">
              © {new Date().getFullYear()} Paddy Spaces. All Rights Reserved.
            </span>
            <div className="flex items-center gap-6">
              {["Privacy", "Legal", "Accessibility"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/35 hover:text-white/65 transition-colors duration-300"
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
