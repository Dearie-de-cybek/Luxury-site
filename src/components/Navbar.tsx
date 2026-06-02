"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, User, ShoppingBag, Menu, Plus, X } from "iconoir-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center transition-all duration-500 ease-out",
          isScrolled
            ? "bg-white/95 text-[#070709] backdrop-blur-md py-4 md:py-5"
            : "bg-transparent text-luxury-text"
        )}
      >
        {/* Left Side: Contact Us */}
        <div className="flex-1 flex justify-start items-center">
          <Link
            href="/contact"
            className="group flex items-center gap-1.5 text-[10px] md:text-xs uppercase tracking-widest font-light text-luxury-text"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="relative pb-0.5">
              Contact Us
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
            </span>
          </Link>
        </div>

        {/* Center: Logo */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            className="text-xl md:text-2xl font-light tracking-[0.3em] transition-colors"
          >
            AETHER
          </Link>
        </div>

        {/* Right Side: Search, User, Bag, Menu */}
        <div className="flex-1 flex justify-end items-center gap-4 md:gap-6">
          <button className="hover:opacity-70 transition-opacity cursor-pointer p-1">
            <Search className="w-4 md:w-5 h-4 md:h-5" />
          </button>
          
          <button className="hover:opacity-70 transition-opacity cursor-pointer p-1">
            <User className="w-4 md:w-5 h-4 md:h-5" />
          </button>

          <button className="hover:opacity-70 transition-opacity cursor-pointer p-1 relative">
            <ShoppingBag className="w-4 md:w-5 h-4 md:h-5" />
            <span className={cn(
              "absolute -top-1 -right-1.5 text-[8px] font-mono w-3.5 h-3.5 rounded-full flex items-center justify-center",
              isScrolled ? "bg-[#070709] text-white" : "bg-luxury-text text-luxury-bg"
            )}>
              0
            </span>
          </button>

          <button
            onClick={() => setIsOpen(true)}
            className="hover:opacity-70 transition-opacity cursor-pointer p-1"
          >
            <Menu className="w-4 md:w-5 h-4 md:h-5" />
          </button>
        </div>
      </header>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Sidebar content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 180, damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-white p-8 md:p-12 z-50 flex flex-col justify-between shadow-2xl"
            >
              {/* Top of Sidebar */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-zinc-400">NAVIGATION</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-zinc-100 transition-colors cursor-pointer p-1.5 bg-zinc-50 rounded-full"
                >
                  <X className="w-4 h-4 text-luxury-text" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-8 my-auto text-left">
                {[
                  { href: "/", label: "Home" },
                  { href: "/spaces", label: "Spaces" },
                  { href: "/craft", label: "Craft" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "group relative text-2xl md:text-3xl font-light uppercase tracking-widest transition-colors self-start pb-1",
                        isActive ? "text-luxury-text" : "text-luxury-text-muted hover:text-luxury-text"
                      )}
                    >
                      <span>{link.label}</span>
                      <span className={cn(
                        "absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text transition-transform duration-500 origin-left ease-out",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )} />
                    </Link>
                  );
                })}
              </nav>

              {/* Bottom of Sidebar */}
              <div className="space-y-4 pt-8 text-left">
                <p className="text-[10px] text-luxury-text-muted uppercase tracking-widest">Inquiries</p>
                <a 
                  href="mailto:office@aether.luxury" 
                  className="group relative inline-block text-sm font-light text-luxury-text pb-0.5"
                >
                  office@aether.luxury
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-text scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
