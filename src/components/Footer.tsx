import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040405] border-t border-luxury-border/60 py-16 px-6 md:px-12 mt-auto">
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        {/* Left Column: Brand Identity */}
        <div className="md:col-span-4 space-y-4">
          <Link href="/" className="text-xl font-light tracking-[0.3em] hover:text-luxury-accent transition-colors">
            AETHER
          </Link>
          <p className="text-luxury-text-muted text-xs leading-relaxed max-w-[30ch] font-light">
            Designing weightless architectures and high-fidelity environments for the modern vanguard.
          </p>
        </div>

        {/* Center Columns: Directory links */}
        <div className="md:col-span-4 grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-luxury-accent font-medium">Index</h4>
            <ul className="space-y-2 text-xs text-luxury-text-muted font-light">
              <li>
                <Link href="/" className="hover:text-luxury-text transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/spaces" className="hover:text-luxury-text transition-colors">Spaces</Link>
              </li>
              <li>
                <Link href="/craft" className="hover:text-luxury-text transition-colors">Craft</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-luxury-text transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-luxury-accent font-medium">Connect</h4>
            <ul className="space-y-2 text-xs text-luxury-text-muted font-light">
              <li className="flex items-center gap-1 group cursor-pointer hover:text-luxury-text transition-colors">
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3 text-luxury-accent/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </li>
              <li className="flex items-center gap-1 group cursor-pointer hover:text-luxury-text transition-colors">
                <span>Pinterest</span>
                <ArrowUpRight className="w-3 h-3 text-luxury-accent/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </li>
              <li className="flex items-center gap-1 group cursor-pointer hover:text-luxury-text transition-colors">
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-luxury-accent/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Inquiries */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-[10px] uppercase tracking-widest text-luxury-accent font-medium">Global Bureau</h4>
          <p className="text-xs text-luxury-text-muted font-light leading-relaxed">
            Rue du Rhône 30, 1204 Geneva, Switzerland<br />
            Minato-ku, Tokyo 106-0032, Japan
          </p>
          <div className="pt-2">
            <Link
              href="mailto:office@aether.luxury"
              className="text-xs text-luxury-accent hover:text-luxury-accent-hover font-mono transition-colors"
            >
              office@aether.luxury
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1400px] mx-auto w-full mt-12 pt-8 border-t border-luxury-border/30 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-luxury-text-muted font-mono">
        <div>
          &copy; {currentYear} AETHER SPACES. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <span className="cursor-pointer hover:text-luxury-text transition-colors">PRIVACY REGULATION</span>
          <span className="cursor-pointer hover:text-luxury-text transition-colors">TERMS OF DISCLOSURE</span>
        </div>
      </div>
    </footer>
  );
}
