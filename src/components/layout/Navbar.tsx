import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { mainNavigation, navActionCta } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { SocialLinks } from '../ui/SocialLinks';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // On the Work page the gallery images start at the very top — always use the solid style
  const isWorkPage = location.pathname.startsWith('/work');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll + touch-action when mobile menu is open — prevents scroll-collapse glitch
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  // Close menu on route change (link navigation), NOT on scroll
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle hash scrolling on page — only called explicitly on link clicks
  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path.startsWith('/#')) {
      const targetId = path.replace('/#', '');
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* ── Navbar Header (z-50, always above drawer) ── */}
      <header
        id="site-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isWorkPage || isScrolled
            ? 'bg-black/92 backdrop-blur-md border-b border-white/10 py-4 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="site-container flex items-center justify-between">
          {/* Wordmark / Brand Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label={`${siteConfig.wordmark} — Home`}
          >
            <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-text-primary uppercase group-hover:text-white transition-colors">
              {siteConfig.wordmark}
            </span>
          </Link>

          {/* Desktop Navigation Links (unchanged) */}
          <div className="hidden md:flex items-center gap-10">
            <nav className="flex items-center gap-8" aria-label="Main Navigation">
              {mainNavigation.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : item.path === '/work'
                    ? location.pathname.startsWith('/work')
                    : location.pathname === item.path;

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`group relative text-xs tracking-widest uppercase transition-colors duration-200 py-1 ${
                      isActive
                        ? 'text-text-primary font-semibold'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* "Let's Talk" CTA */}
            <Link
              to={navActionCta.path}
              onClick={() => handleNavClick(navActionCta.path)}
              className="group relative inline-flex items-center gap-2 rounded-none border border-white/15 bg-black px-4 py-2 text-xs font-semibold tracking-widest uppercase text-text-primary transition-all duration-200 hover:border-accent hover:text-white hover:bg-surface-secondary active:scale-[0.98]"
            >
              <span>{navActionCta.label}</span>
              <ArrowUpRight
                size={13}
                className="text-text-secondary transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile Menu Trigger (hamburger / X) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden relative z-50 flex h-10 w-10 items-center justify-center border border-white/10 text-text-primary hover:border-white/25 transition-colors focus:outline-none"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ── Mobile Full-Screen Drawer Overlay (z-40, below header) ──
           Positioned full inset-0 so header-height changes never cause a visual jump.
           bg-black/75 + backdrop-blur-xl gives the frosted-glass blur effect.
           md:hidden — desktop is completely unaffected.                            */}
      <div
        className={`fixed inset-0 z-40 bg-black/75 backdrop-blur-xl md:hidden transition-opacity duration-300 ease-in-out ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
        // Prevent any stray touch-scroll from propagating to the page
        onTouchMove={(e) => e.stopPropagation()}
      >
        {/* Inner scroll area — pt-20 clears the fixed header */}
        <div className="h-full overflow-y-auto overscroll-contain">
          <div className="site-container pt-24 pb-10 flex flex-col justify-between min-h-full">
            {/* Nav Links */}
            <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
              {mainNavigation.map((item, idx) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => handleNavClick(item.path)}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className="text-2xl font-display font-bold uppercase tracking-tight text-text-secondary hover:text-text-primary transition-colors flex items-center justify-between border-b border-white/5 pb-4"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-mono text-text-muted">0{idx + 1}</span>
                </Link>
              ))}
            </nav>

            {/* Bottom CTA + Social */}
            <div className="space-y-4 pt-6 mt-10 border-t border-white/10">
              <Link
                to={navActionCta.path}
                onClick={() => handleNavClick(navActionCta.path)}
                className="w-full inline-flex items-center justify-center gap-2 border border-accent bg-accent/10 py-4 text-xs font-bold tracking-widest uppercase text-accent hover:bg-accent hover:text-black transition-all"
              >
                <span>{navActionCta.label}</span>
                <ArrowUpRight size={14} />
              </Link>

              {/* Social icons */}
              <div className="flex items-center justify-between pt-1">
                <p className="text-xs text-text-muted uppercase tracking-wider">
                  {siteConfig.author}
                </p>
                <SocialLinks size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
