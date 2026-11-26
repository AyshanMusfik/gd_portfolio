import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { footerNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="w-full border-t border-border-subtle bg-black pt-20 pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Identity Column */}
          <div className="md:col-span-2 space-y-5">
            <span className="font-display text-2xl font-bold tracking-tight text-text-primary uppercase">
              {siteConfig.author}
            </span>
            <p className="max-w-md text-sm text-text-secondary leading-relaxed">
              {profileData.bioSummary}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 border border-border-subtle bg-surface-secondary px-3 py-1.5 text-xs text-text-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                <span>{profileData.availability.message}</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <span className="text-[11px] font-semibold tracking-ultra uppercase text-text-muted">
              Navigation
            </span>
            <ul className="space-y-2.5">
              {footerNavigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-xs uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Socials */}
          <div className="space-y-4">
            <span className="text-[11px] font-semibold tracking-ultra uppercase text-text-muted">
              Network
            </span>
            <ul className="space-y-2.5">
              {profileData.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors duration-150"
                    aria-label={social.ariaLabel}
                  >
                    <span>{social.platform}</span>
                    <ArrowUpRight size={12} className="opacity-60 text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-border-subtle pt-8 gap-4 text-xs text-text-muted">
          <p>© {currentYear} {siteConfig.author}. All rights reserved.</p>
          <p className="tracking-widest uppercase">Pure Black Editorial Visual Identity</p>
        </div>
      </div>
    </footer>
  );
};
