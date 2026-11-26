import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle/50 bg-black/80 backdrop-blur-md">
      <div className="site-container flex h-20 items-center justify-between">
        {/* Editorial Logo / Monogram */}
        <Link
          to="/"
          className="group flex items-center gap-3 transition-opacity duration-200 hover:opacity-80"
          aria-label="Homepage"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-foreground text-sm font-black tracking-tighter text-black">
            GD
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wider uppercase text-foreground">
              {siteConfig.shortTitle}
            </span>
            <span className="text-xs tracking-widest text-muted uppercase">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main Navigation"
        >
          {mainNavigation.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm tracking-wider uppercase transition-colors duration-200 ${
                  isActive
                    ? 'text-foreground font-medium'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded border border-border-subtle text-foreground hover:bg-surface-50 transition-colors"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border-subtle bg-surface-100 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4">
            {mainNavigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium tracking-wider uppercase text-muted hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
