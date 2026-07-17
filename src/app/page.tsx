"use client";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { SignalsGrid } from "@/components/sections/signals-grid";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SignalsGrid />
      <Footer />
    </main>
  );
}
