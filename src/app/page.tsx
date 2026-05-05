'use client';

import Navbar from '@/components/layout/navbar';
import { Component as Hero } from '@/components/ui/lumina-interactive-list';
import About from '@/components/ui/glassmorphism-trust-hero';
import { CardsSlider as Work } from '@/components/ui/cards-slider-shadcnui';
import { SocialConnect as Contact } from '@/components/ui/connect-with-us';
import { Footer } from '@/components/ui/footer-section';

export default function PortfolioPage() {
  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}
