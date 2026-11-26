import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { siteConfig } from '../../data/siteConfig';

interface CheckerboardGalleryProps {
  readonly projects: readonly Project[];
  readonly onSelectProject: (project: Project) => void;
}

export const CheckerboardGallery: React.FC<CheckerboardGalleryProps> = ({
  projects,
  onSelectProject,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Drag interaction state
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  // Active / hovered project for linking top and bottom cells
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Scroll progress (0 to 1) and active index
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  // ── Wheel Navigation (vertical wheel -> horizontal scroll) ───────────────
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // If deltaY is non-zero, translate to horizontal scroll
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        container.scrollLeft += e.deltaY * 1.15;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  // ── Update scroll progress and active index ──────────────────────────────
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const progress = maxScroll > 0 ? container.scrollLeft / maxScroll : 0;
    setScrollProgress(progress);

    // Approximate active project based on scroll position
    const columnWidth = container.clientWidth >= 1024 ? 420 : 340;
    const currentIdx = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(container.scrollLeft / columnWidth))
    );
    setActiveProjectIndex(currentIdx);
  }, [projects.length]);

  // ── Mouse Drag Handlers ──────────────────────────────────────────────────
  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setIsMouseDown(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeftStart(container.scrollLeft);
    setHasDragged(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.35; // Drag sensitivity multiplier

    if (Math.abs(walk) > 6) {
      setHasDragged(true);
    }
    container.scrollLeft = scrollLeftStart - walk;
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  // ── Arrow Key Navigation ─────────────────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const columnWidth = container.clientWidth >= 1024 ? 420 : 340;
      if (e.key === 'ArrowRight') {
        container.scrollBy({ left: columnWidth, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        container.scrollBy({ left: -columnWidth, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ── Arrow Button Controls ────────────────────────────────────────────────
  const scrollStep = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const columnWidth = container.clientWidth >= 1024 ? 420 : 340;
    container.scrollBy({
      left: direction === 'next' ? columnWidth : -columnWidth,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className="relative w-full h-[100svh] bg-black select-none overflow-hidden"
      data-lenis-prevent
    >
      {/* ── Desktop & Tablet 2-Row Checkerboard Gallery Track ── */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className={`hidden md:flex w-full h-full overflow-x-auto overflow-y-hidden no-scrollbar ${
          isMouseDown ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((project, idx) => {
          const isEven = idx % 2 === 1; // 0 is odd (Project 01), 1 is even (Project 02), etc.
          const isHovered = hoveredProjectId === project.id;
          const numberDisplay = String(project.order || idx + 1).padStart(2, '0');

          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
              className="group shrink-0 h-full flex flex-col border-r border-white/10 transition-colors duration-300"
              style={{
                width: 'clamp(320px, 24vw, 440px)',
              }}
            >
              {/* ── ROW 1 (Top Half: 50% height) ── */}
              <div
                className="relative h-1/2 w-full border-b border-white/10 overflow-hidden cursor-pointer bg-black"
                onClick={() => {
                  if (!hasDragged) onSelectProject(project);
                }}
              >
                {!isEven ? (
                  /* Project 01, 03, 05: Top is IMAGE */
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                        isHovered ? 'scale-105 brightness-110' : 'scale-100 brightness-95'
                      }`}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                    />
                    {/* Top gradient vignette to ensure navbar clarity */}
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/75 via-black/25 to-transparent pointer-events-none" />
                    {/* Hover indicator overlay */}
                    <div
                      className={`absolute inset-0 bg-accent/10 transition-opacity duration-300 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                ) : (
                  /* Project 02, 04, 06: Top is TYPOGRAPHY PANEL */
                  <div
                    className={`relative w-full h-full p-8 flex flex-col justify-between transition-colors duration-300 overflow-hidden ${
                      isHovered ? 'bg-[#060606]' : 'bg-black'
                    }`}
                  >
                    {/* Top gradient for navbar clarity */}
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

                    {/* Top-Left: Number + Underline */}
                    <div className="relative z-10 pt-16 lg:pt-20">
                      <span className="font-display text-xl lg:text-2xl font-bold tracking-tight text-white block">
                        {numberDisplay}
                      </span>
                      <div
                        className={`h-[2px] bg-accent transition-all duration-300 mt-1 ${
                          isHovered ? 'w-10' : 'w-5'
                        }`}
                      />
                    </div>

                    {/* Bottom-Right: Vertical Title reading upwards — anchored to bottom edge */}
                    <div
                      className="absolute right-6 bottom-6 flex items-baseline gap-3 max-h-[75%]"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      <h2
                        className={`font-display text-2xl lg:text-3xl font-bold tracking-tight uppercase whitespace-nowrap overflow-hidden transition-colors duration-300 ${
                          isHovered ? 'text-accent' : 'text-white'
                        }`}
                        style={{ maxHeight: '90%' }}
                      >
                        {project.title}
                      </h2>
                      <span className="text-[10px] font-bold tracking-ultra uppercase text-accent whitespace-nowrap">
                        {project.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* ── ROW 2 (Bottom Half: 50% height) ── */}
              <div
                className="relative h-1/2 w-full overflow-hidden cursor-pointer bg-black"
                onClick={() => {
                  if (!hasDragged) onSelectProject(project);
                }}
              >
                {!isEven ? (
                  /* Project 01, 03, 05: Bottom is TYPOGRAPHY PANEL */
                  <div
                    className={`relative w-full h-full p-8 flex flex-col justify-between transition-colors duration-300 overflow-hidden ${
                      isHovered ? 'bg-[#060606]' : 'bg-black'
                    }`}
                  >
                    {/* Top-Left: Number + Underline */}
                    <div className="relative z-10 pt-4">
                      <span className="font-display text-xl lg:text-2xl font-bold tracking-tight text-white block">
                        {numberDisplay}
                      </span>
                      <div
                        className={`h-[2px] bg-accent transition-all duration-300 mt-1 ${
                          isHovered ? 'w-10' : 'w-5'
                        }`}
                      />
                    </div>

                    {/* Bottom-Right: Vertical Title anchored to bottom, clipped within panel */}
                    <div
                      className="absolute right-6 bottom-16 lg:bottom-20 flex items-baseline gap-3 max-h-[75%]"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      <h2
                        className={`font-display text-2xl lg:text-3xl font-bold tracking-tight uppercase whitespace-nowrap overflow-hidden transition-colors duration-300 ${
                          isHovered ? 'text-accent' : 'text-white'
                        }`}
                        style={{ maxHeight: '90%' }}
                      >
                        {project.title}
                      </h2>
                      <span className="text-[10px] font-bold tracking-ultra uppercase text-accent whitespace-nowrap">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom vignette */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                  </div>
                ) : (
                  /* Project 02, 04, 06: Bottom is IMAGE */
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                        isHovered ? 'scale-105 brightness-110' : 'scale-100 brightness-95'
                      }`}
                      loading="lazy"
                    />
                    {/* Bottom gradient vignette */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
                    {/* Hover indicator overlay */}
                    <div
                      className={`absolute inset-0 bg-accent/10 transition-opacity duration-300 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Mobile Touch-Friendly Exhibition Layout (< 768px) ── */}
      <div className="md:hidden w-full h-full overflow-y-auto pt-24 pb-16 px-5 space-y-10">
        <div className="space-y-2 border-b border-white/10 pb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-accent">
            Selected Works
          </span>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-white">
            Portfolio Gallery
          </h1>
          <p className="text-xs text-text-secondary">
            Tap any project to explore full case study and original artifacts.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group border border-white/10 bg-surface-secondary overflow-hidden transition-all duration-300 active:scale-[0.99] active:border-accent"
            >
              {/* Artwork Cover */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                <img
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading={idx < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 text-[11px] font-mono font-bold text-accent border border-white/10">
                  {String(project.order || idx + 1).padStart(2, '0')}
                </div>
              </div>

              {/* Editorial Caption Panel */}
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-text-muted uppercase">
                  <span className="text-accent font-semibold">{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="font-display text-2xl font-bold uppercase text-white group-hover:text-accent transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight size={16} className="text-accent" />
                </h2>
                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ── Bottom Floating Editorial Chrome Overlay (Desktop & Tablet) ── */}
      <footer className="hidden md:flex fixed bottom-0 left-0 right-0 z-30 pointer-events-none items-end justify-between px-8 py-5">
        {/* Bottom-Left: Get in Touch / Back Home */}
        <div className="pointer-events-auto flex items-center gap-4 text-xs font-semibold tracking-widest uppercase text-text-muted">
          <Link
            to="/contact"
            className="group flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span>Get in touch</span>
          </Link>
        </div>

        {/* Center: Scroll Drag Hint & Minimal Progress Bar */}
        <div className="pointer-events-auto flex flex-col items-center gap-2">
          <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-text-muted">
            <button
              type="button"
              onClick={() => scrollStep('prev')}
              className="p-1 hover:text-accent transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft size={12} />
            </button>
            <span className="hidden lg:inline text-text-secondary">Drag or scroll horizontally</span>
            <button
              type="button"
              onClick={() => scrollStep('next')}
              className="p-1 hover:text-accent transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Minimal 120px progress bar */}
          <div className="w-28 sm:w-36 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-150"
              style={{
                width: `${Math.max(8, Math.min(100, scrollProgress * 100))}%`,
              }}
            />
          </div>
        </div>

        {/* Bottom-Right: Project Index & Studio Year */}
        <div className="pointer-events-auto flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-text-muted">
          <span className="text-white">
            <strong className="text-accent">{String(activeProjectIndex + 1).padStart(2, '0')}</strong> /{' '}
            {String(projects.length).padStart(2, '0')}
          </span>
          <span className="text-white/20">•</span>
          <span className="text-[11px] text-text-muted hidden lg:inline">
            {siteConfig.wordmark}
          </span>
        </div>
      </footer>
    </div>
  );
};
