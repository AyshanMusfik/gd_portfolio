import React from 'react';
import { siteConfig } from '../data/siteConfig';

export const ServicesMarquee: React.FC = () => {
  const items: readonly string[] = siteConfig.servicesMarquee;

  return (
    <section
      className="marquee-container w-full border-y border-white/10 bg-black py-5 overflow-hidden select-none"
      aria-label="Core Services Marquee"
    >
      <div className="flex w-full overflow-hidden">
        {/* Track 1: Accessible for screen readers */}
        <div className="animate-marquee flex items-center shrink-0">
          {items.map((item: string, index: number) => (
            <div key={`primary-${index}`} className="flex items-center">
              <span className="font-display text-sm sm:text-base md:text-lg font-bold tracking-widest text-text-primary uppercase px-6 whitespace-nowrap">
                {item}
              </span>
              <span
                className="text-accent text-xs px-2 select-none opacity-80"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </div>

        {/* Track 2: Duplicate for seamless visual loop, hidden from screen readers */}
        <div
          className="animate-marquee flex items-center shrink-0"
          aria-hidden="true"
        >
          {items.map((item: string, index: number) => (
            <div key={`duplicate-${index}`} className="flex items-center">
              <span className="font-display text-sm sm:text-base md:text-lg font-bold tracking-widest text-text-primary uppercase px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-accent text-xs px-2 select-none opacity-80">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
