import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Mail, Shield, Globe } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-luxury-bg pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-luxury-accent font-medium mb-3 block">
                Get In Touch
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-none font-light mb-6">
                Initiate a Project
              </h1>
              <p className="text-luxury-text-muted text-base leading-relaxed font-light max-w-[45ch]">
                To collaborate on a new residence, workspace, or specialty pavilion, submit your project scope. Our curators will review specifications for alignment with our calendar.
              </p>
            </div>

            {/* Direct Coordinates */}
            <div className="space-y-6 border-t border-luxury-border pt-8">
              <h3 className="text-xs uppercase tracking-widest text-luxury-accent font-medium">
                Direct Coordinates
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-luxury-card border border-luxury-border p-3.5 rounded-xl">
                    <Mail className="w-4 h-4 text-luxury-accent" />
                  </div>
                  <div>
                    <span className="text-[10px] text-luxury-text-muted uppercase tracking-wider block">Inquiries</span>
                    <a href="mailto:inquire@aether.luxury" className="text-sm font-light hover:text-luxury-accent transition-colors">
                      inquire@aether.luxury
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-luxury-card border border-luxury-border p-3.5 rounded-xl">
                    <Globe className="w-4 h-4 text-luxury-accent" />
                  </div>
                  <div>
                    <span className="text-[10px] text-luxury-text-muted uppercase tracking-wider block">Headquarters</span>
                    <span className="text-sm font-light">
                      Geneva &bull; Zurich &bull; Tokyo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-3 bg-luxury-card/50 border border-luxury-border rounded-2xl p-4 max-w-sm">
              <Shield className="w-5 h-5 text-luxury-accent/80 flex-shrink-0" />
              <p className="text-xs text-luxury-text-muted font-light leading-snug">
                All coordinates are encrypted. We respect NDAs and secure data sovereignty.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
