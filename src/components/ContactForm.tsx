"use client";

import { useState } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

// Zod Schema for Luxury Spatial Inquiry
const inquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  projectType: z.string().min(1, "Please select a valid spatial project sector"),
  message: z.string().min(10, "Inquiry details must be at least 10 characters"),
});

type InquiryData = z.infer<typeof inquirySchema>;

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name as keyof InquiryData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    // Validate using Zod
    const result = inquirySchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof InquiryData, string>> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          formattedErrors[err.path[0] as keyof InquiryData] = err.message;
        }
      });
      setErrors(formattedErrors);
      setIsSubmitting(false);
      return;
    }

    // Simulate luxury API submission delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-luxury-card border border-luxury-border rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)]">
      {/* Accent glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-accent/40 to-transparent" />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
          >
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="fullName" className="text-xs uppercase tracking-widest text-luxury-accent font-medium">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-luxury-bg border border-luxury-border hover:border-luxury-border-hover focus:border-luxury-accent transition-all duration-300 rounded-xl px-5 py-3.5 text-sm outline-none placeholder:text-zinc-600 focus:shadow-[0_0_15px_rgba(197,168,128,0.05)] disabled:opacity-50"
                placeholder="Marcus Aurelius"
              />
              {errors.fullName && (
                <span className="text-xs text-rose-400 font-light mt-1">{errors.fullName}</span>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-luxury-accent font-medium">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-luxury-bg border border-luxury-border hover:border-luxury-border-hover focus:border-luxury-accent transition-all duration-300 rounded-xl px-5 py-3.5 text-sm outline-none placeholder:text-zinc-600 focus:shadow-[0_0_15px_rgba(197,168,128,0.05)] disabled:opacity-50"
                placeholder="marcus@aether.luxury"
              />
              {errors.email && (
                <span className="text-xs text-rose-400 font-light mt-1">{errors.email}</span>
              )}
            </div>

            {/* Project Type */}
            <div className="flex flex-col gap-2">
              <label htmlFor="projectType" className="text-xs uppercase tracking-widest text-luxury-accent font-medium">
                Project Scale
              </label>
              <div className="relative">
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-luxury-bg border border-luxury-border hover:border-luxury-border-hover focus:border-luxury-accent transition-all duration-300 rounded-xl px-5 py-3.5 text-sm outline-none appearance-none cursor-pointer disabled:opacity-50 text-luxury-text"
                >
                  <option value="" disabled className="text-zinc-600">Select Project Sector</option>
                  <option value="residential" className="bg-luxury-card">Private Residences</option>
                  <option value="commercial" className="bg-luxury-card">Bespoke Galleries & Spaces</option>
                  <option value="bespoke" className="bg-luxury-card">High-Altitude Lodges & Pavilions</option>
                  <option value="other" className="bg-luxury-card">Other Explorations</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-luxury-accent/60">
                  <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {errors.projectType && (
                <span className="text-xs text-rose-400 font-light mt-1">{errors.projectType}</span>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs uppercase tracking-widest text-luxury-accent font-medium">
                Inquiry Details
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                rows={5}
                className="w-full bg-luxury-bg border border-luxury-border hover:border-luxury-border-hover focus:border-luxury-accent transition-all duration-300 rounded-xl px-5 py-3.5 text-sm outline-none placeholder:text-zinc-600 resize-none focus:shadow-[0_0_15px_rgba(197,168,128,0.05)] disabled:opacity-50"
                placeholder="Describe your vision, geographical context, and spatial objectives..."
              />
              {errors.message && (
                <span className="text-xs text-rose-400 font-light mt-1">{errors.message}</span>
              )}
            </div>

            {/* Action Button (Tactile Click) */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileTap={{ scale: 0.98, y: 1 }}
              className="w-full mt-4 flex items-center justify-center gap-2 bg-luxury-accent hover:bg-luxury-accent-hover text-luxury-bg py-4 px-6 rounded-xl font-medium text-sm tracking-widest uppercase transition-colors duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group shadow-lg shadow-luxury-accent/10"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>TRANSMITTING INQUIRY...</span>
                </>
              ) : (
                <>
                  <span>REQUEST BRIEFING</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="text-center py-12 flex flex-col items-center justify-center space-y-6"
          >
            <div className="bg-luxury-accent/15 p-6 rounded-full border border-luxury-accent/30 text-luxury-accent animate-pulse">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-light tracking-tight text-luxury-text">
                Transmission Complete
              </h3>
              <p className="text-luxury-text-muted text-sm leading-relaxed max-w-[36ch] mx-auto font-light">
                Your inquiry has bypassed orbit. A design partner will reach out via encrypted link within 24 standard solar hours.
              </p>
            </div>
            <button
              onClick={() => {
                setFormData({ fullName: "", email: "", projectType: "", message: "" });
                setIsSuccess(false);
              }}
              className="text-xs uppercase tracking-widest text-luxury-accent hover:text-luxury-accent-hover transition-colors font-medium border-b border-luxury-accent/30 pb-0.5 hover:border-luxury-accent"
            >
              Send New Transmission
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
