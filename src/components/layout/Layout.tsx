import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

export const Layout: React.FC = () => {
  useSmoothScroll();
  const location = useLocation();
  const isWorkRoute = location.pathname === '/work';

  return (
    <div className="flex min-h-screen flex-col bg-black text-text-primary antialiased selection:bg-accent selection:text-black">
      {/* Skip to Content Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-black font-semibold uppercase text-xs tracking-wider"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className={`flex-1 ${isWorkRoute ? 'h-screen overflow-hidden' : ''}`}>
        <Outlet />
      </main>

      {!isWorkRoute && <Footer />}
    </div>
  );
};
