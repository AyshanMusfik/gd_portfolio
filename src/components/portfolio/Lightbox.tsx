import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectMediaItem } from '../../types/project';

interface LightboxProps {
  readonly items: readonly ProjectMediaItem[];
  readonly activeIndex: number;
  readonly onClose: () => void;
  readonly onIndexChange: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onIndexChange,
}) => {
  const currentItem = items[activeIndex];

  const handlePrev = useCallback(() => {
    onIndexChange((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onIndexChange]);

  const handleNext = useCallback(() => {
    onIndexChange((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onIndexChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  if (!currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="High-resolution artwork viewer"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/95 backdrop-blur-xl p-4 sm:p-8 select-none animate-fadeIn"
    >
      {/* Top Header Bar */}
      <div className="w-full flex items-center justify-between text-xs tracking-widest uppercase text-text-secondary z-10">
        <div className="flex items-center gap-3">
          <span className="text-accent font-semibold">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-text-muted">/</span>
          <span>{String(items.length).padStart(2, '0')}</span>
          {currentItem.caption && (
            <span className="hidden md:inline text-text-muted truncate max-w-md">
              — {currentItem.caption}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="group flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-text-primary hover:border-accent hover:text-accent hover:bg-accent/10 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          aria-label="Close lightbox"
        >
          <span>CLOSE</span>
          <X size={14} className="transition-transform group-hover:rotate-90" />
        </button>
      </div>

      {/* Main Image Area with Prev/Next Controls */}
      <div className="relative flex-1 w-full flex items-center justify-center my-4 overflow-hidden">
        {/* Previous Button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 z-20 flex h-12 w-12 items-center justify-center border border-white/20 bg-black/80 text-white hover:border-accent hover:text-accent hover:bg-accent/10 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            aria-label="Previous artwork"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        {/* Artwork Image Container */}
        <div className="relative max-h-full max-w-full flex items-center justify-center p-2">
          <img
            key={currentItem.url}
            src={currentItem.url}
            alt={currentItem.alt || 'High-resolution artwork view'}
            className="max-h-[82vh] max-w-[90vw] object-contain shadow-2xl transition-all duration-300 animate-zoomIn"
            loading="eager"
          />
        </div>

        {/* Next Button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 sm:right-4 z-20 flex h-12 w-12 items-center justify-center border border-white/20 bg-black/80 text-white hover:border-accent hover:text-accent hover:bg-accent/10 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            aria-label="Next artwork"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {/* Bottom Caption & Controls */}
      <div className="w-full flex items-center justify-between text-xs tracking-wider text-text-muted z-10 pt-2 border-t border-white/10">
        <p className="truncate text-text-secondary text-xs">
          {currentItem.caption || currentItem.alt}
        </p>
        <span className="text-[11px] font-mono tracking-widest text-text-muted uppercase hidden sm:block">
          Use ← → keys to navigate • ESC to close
        </span>
      </div>
    </div>
  );
};
