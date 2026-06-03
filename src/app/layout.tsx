import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AtelierChat from "@/components/AtelierChat";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PADDY | Haute Architecture & Spatial Design",
  description: "Crafting weightless spatial experiences, high-fidelity luxury residences, and bespoke modern environments with ultimate sensory precision.",
  keywords: ["luxury architecture", "spatial design", "bespoke residences", "minimalist design", "premium interiors"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-[100dvh] bg-luxury-bg text-luxury-text flex flex-col font-sans">
        <SmoothScrollProvider>
          {children}
          <AtelierChat />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
