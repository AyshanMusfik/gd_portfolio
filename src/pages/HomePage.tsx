import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { ServicesMarquee } from '../sections/ServicesMarquee';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full bg-black min-h-screen">
      {/* Cinematic Hero Section */}
      <HeroSection />

      {/* Services Marquee */}
      <ServicesMarquee />

      {/* Section placeholder anchors for seamless navigation without broken links */}
      <div id="about" className="sr-only">
        About Section Anchor
      </div>
      <div id="services" className="sr-only">
        Services Section Anchor
      </div>
    </div>
  );
};
