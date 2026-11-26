import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import { footerNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-subtle bg-black pt-16 pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Identity Column */}
          <div className="md:col-span-2 space-y-4">
            <span className="text-xl font-bold tracking-tight text-foreground uppercase">
              {siteConfig.author}
            </span>
            <p className="max-w-md text-sm text-muted leading-relaxed">
              {profileData.bioSummary}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-50 px-3 py-1 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {profileData.availability.message}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-muted">
              Navigation
            </span>
            <ul className="space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-muted hover:text-foreground transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Socials */}
          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-muted">
              Network
            </span>
            <ul className="space-y-2">
              {profileData.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors duration-150"
                    aria-label={social.ariaLabel}
                  >
                    {social.platform}
                    <ArrowUpRight size={14} className="opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-border-subtle/50 pt-8 gap-4 text-xs text-muted">
          <p>© {currentYear} {siteConfig.author}. All rights reserved.</p>
          <p className="tracking-wider uppercase">Pure Black Editorial Visual Identity</p>
        </div>
      </div>
    </footer>
  );
};
