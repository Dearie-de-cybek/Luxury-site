"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, User, ShoppingBag, Menu, Plus, X } from "iconoir-react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { label: "Ready-to-Wear",     href: "/spaces" },
  { label: "Leather Bags",      href: "/spaces" },
  { label: "Designer Footwear", href: "/spaces" },
  { label: "Fine Accessories",  href: "/spaces" },
];

const navLinks = [
  { label: "Home",    href: "/" },
  { label: "Spaces",  href: "/spaces" },
  { label: "Craft",   href: "/craft" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen]     = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const headerCls = cn(
    "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out",
    isScrolled
      ? "bg-white/95 text-[#070709] backdrop-blur-md"
      : "bg-transparent text-luxury-text"
  );

  return (
    <>
      {/* ── Top bar ───────────────────────────────────────── */}
      <header className={headerCls}>

        {/* Mobile ─ hamburger left · PADDY · icons right */}
        <div className="flex md:hidden items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="hover:opacity-60 transition-opacity cursor-pointer p-1"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="text-lg font-light tracking-[0.3em]">
              PADDY
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1">
              <User className="w-[18px] h-[18px]" />
            </button>
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1 relative">
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span className={cn(
                "absolute -top-1 -right-1.5 text-[8px] font-mono w-3.5 h-3.5 rounded-full flex items-center justify-center",
                isScrolled ? "bg-[#070709] text-white" : "bg-luxury-text text-luxury-bg"
              )}>
                0
              </span>
            </button>
          </div>
        </div>

        {/* Desktop ─ contact · PADDY · icons + menu */}
        <div className="hidden md:flex items-center justify-between px-12 py-7">
          <div className="flex-1 flex justify-start">
            <Link
              href="/contact"
              className="group flex items-center gap-1.5 text-xs uppercase tracking-widest font-light"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="relative pb-0.5">
                Contact Us
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-current scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
              </span>
            </Link>
          </div>

          <Link href="/" className="flex-shrink-0 text-2xl font-light tracking-[0.3em]">
            PADDY
          </Link>

          <div className="flex-1 flex justify-end items-center gap-5">
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1">
              <User className="w-5 h-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity cursor-pointer p-1 relative">
              <ShoppingBag className="w-5 h-5" />
              <span className={cn(
                "absolute -top-1 -right-1.5 text-[8px] font-mono w-3.5 h-3.5 rounded-full flex items-center justify-center",
                isScrolled ? "bg-[#070709] text-white" : "bg-luxury-text text-luxury-bg"
              )}>
                0
              </span>
            </button>
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="hover:opacity-60 transition-opacity cursor-pointer p-1"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Sidebar drawer ────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[440px] bg-white z-50 flex flex-col shadow-2xl"
            >
              {/* Header row */}
              <div className="flex items-center justify-between px-8 md:px-10 py-6 border-b border-zinc-100 shrink-0">
                <span className="text-[9px] font-mono tracking-[0.55em] uppercase text-zinc-400">
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-zinc-50 hover:bg-zinc-100 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 text-zinc-600" />
                </button>
              </div>

              {/* ── Categories (top, scrollable) ── */}
              <div className="flex-1 overflow-y-auto">
                <div className="px-8 md:px-10 pt-8">
                  <p className="text-[8px] font-mono tracking-[0.55em] uppercase text-zinc-400 mb-5">
                    Categories
                  </p>

                  {categories.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center justify-between py-[18px] border-b border-zinc-100 last:border-0"
                    >
                      <span className="text-xl md:text-2xl font-light tracking-wide text-[#0d0d0d] group-hover:text-zinc-400 transition-colors duration-300">
                        {cat.label}
                      </span>

                      {/* Right-angle arrow button — slides in on hover */}
                      <span className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center shrink-0 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-[#0d0d0d] group-hover:border-[#0d0d0d] transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-300" />
                      </span>
                    </Link>
                  ))}
                </div>

                {/* ── Nav links (bottom, underlined) ── */}
                <div className="px-8 md:px-10 pt-8 pb-6">
                  <p className="text-[8px] font-mono tracking-[0.55em] uppercase text-zinc-400 mb-6">
                    Navigate
                  </p>
                  <nav className="flex flex-col gap-[14px]">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "inline-block text-[11px] uppercase tracking-[0.35em] font-light pb-1 border-b transition-colors duration-300",
                            isActive
                              ? "text-[#0d0d0d] border-[#0d0d0d]"
                              : "text-zinc-400 border-zinc-200 hover:text-[#0d0d0d] hover:border-[#0d0d0d]"
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Footer: contact + email */}
              <div className="px-8 md:px-10 py-6 border-t border-zinc-100 shrink-0">
                <p className="text-[8px] font-mono tracking-[0.55em] uppercase text-zinc-400 mb-3">
                  Contact Us
                </p>
                <a
                  href="mailto:office@paddy.luxury"
                  className="group relative inline-block text-xs font-light text-[#0d0d0d] pb-0.5"
                >
                  office@paddy.luxury
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#0d0d0d] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
