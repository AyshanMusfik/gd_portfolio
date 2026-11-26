import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { footerNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-subtle bg-black pt-20 pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Identity Column */}
          <div className="md:col-span-2 space-y-5">
            <span className="font-display text-2xl font-bold tracking-tight text-text-primary uppercase">
              {siteConfig.wordmark}
            </span>
            <p className="max-w-md text-sm text-text-secondary leading-relaxed">
              {profileData.bioSummary}
            </p>
            {/* Contact info */}
            <div className="space-y-2">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors group"
                aria-label="Send email"
              >
                <Mail size={12} className="text-accent" />
                <span>{profileData.email}</span>
              </a>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <MapPin size={12} className="text-accent" />
                <span>{profileData.location}</span>
              </div>
            </div>
            <div className="pt-1">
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

          {/* Contact Column */}
          <div className="space-y-4">
            <span className="text-[11px] font-semibold tracking-ultra uppercase text-text-muted">
              Connect
            </span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors duration-150"
                  aria-label="Send email to Ayshan"
                >
                  <span>Email</span>
                  <ArrowUpRight size={12} className="opacity-60 text-accent" />
                </a>
              </li>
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
          <p>© {currentYear} {profileData.fullName}. All rights reserved.</p>
          <p className="tracking-widest uppercase">Creative Graphic Designer — Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
};
