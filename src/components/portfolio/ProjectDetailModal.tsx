import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Maximize2, Layers, Calendar, PenTool } from 'lucide-react';
import type { Project } from '../../types/project';
import { Lightbox } from './Lightbox';

interface ProjectDetailModalProps {
  readonly project: Project;
  readonly allProjects: readonly Project[];
  readonly onClose: () => void;
  readonly onSelectProject: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  // Lock body scroll while modal is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) return; // Lightbox handles its own keys
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextProject, onClose, onSelectProject, prevProject]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — Case Study Details`}
      className="fixed inset-0 z-50 overflow-y-auto bg-black text-text-primary animate-fadeIn"
      data-lenis-prevent
    >
      {/* Sticky Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-black/90 backdrop-blur-md px-6 py-4 md:px-12">
        <button
          type="button"
          onClick={onClose}
          className="group flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-text-secondary hover:text-accent transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          aria-label="Return to horizontal gallery"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Gallery</span>
        </button>

        {/* Project Index */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
          <span className="text-accent font-bold">
            {String(project.order || currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-text-muted">/</span>
          <span className="text-text-muted">{String(allProjects.length).padStart(2, '0')}</span>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="group flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-text-secondary hover:border-accent hover:text-accent hover:bg-accent/10 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          aria-label="Close project view"
        >
          <X size={16} className="transition-transform group-hover:rotate-90" />
        </button>
      </header>

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16 space-y-16">
        {/* Project Header Info */}
        <div className="space-y-8 border-b border-white/10 pb-12">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-block border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-accent">
              {project.category}
            </span>
            <span className="text-xs font-mono tracking-widest text-text-muted">
              {project.year}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
            {project.title}
          </h1>

          <p className="max-w-3xl text-lg sm:text-xl text-text-secondary font-light leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Project Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/5 text-xs">
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
                <Layers size={12} className="text-accent" /> Category
              </span>
              <p className="font-semibold text-text-primary uppercase tracking-wide">
                {project.category}
              </p>
            </div>

            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
                <Calendar size={12} className="text-accent" /> Year
              </span>
              <p className="font-semibold text-text-primary uppercase tracking-wide">
                {project.year}
              </p>
            </div>

            <div className="space-y-1 col-span-2 sm:col-span-1">
              <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
                <PenTool size={12} className="text-accent" /> Tools & Disciplines
              </span>
              <p className="font-semibold text-text-primary uppercase tracking-wide">
                {project.tools.join(' • ')}
              </p>
            </div>
          </div>
        </div>

        {/* Narrative / Context */}
        <div className="max-w-3xl space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-accent">
            Curatorial Statement
          </h2>
          <p className="text-base text-text-secondary leading-relaxed font-normal whitespace-pre-line">
            {project.detailedDescription}
          </p>
        </div>

        {/* Media Showcase Grid */}
        <div className="space-y-8">
          <div className="flex items-end justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-xs font-bold tracking-widest uppercase text-accent">
                Exhibition Artifacts
              </h2>
              <p className="text-xs text-text-muted mt-1">
                {project.gallery.length} authentic high-resolution works in this suite
              </p>
            </div>
            <span className="text-[11px] text-text-muted uppercase tracking-wider hidden sm:block">
              Click artwork to expand
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {project.gallery.map((media, idx) => (
              <figure
                key={media.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative cursor-pointer border border-white/10 bg-surface-secondary overflow-hidden transition-all duration-300 hover:border-accent"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-black/60 flex items-center justify-center p-3">
                  <img
                    src={media.url}
                    alt={media.alt || `${project.title} Artifact ${idx + 1}`}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />

                  {/* Hover Overlay with Zoom Icon */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 border border-accent bg-black/80 px-4 py-2 text-xs font-bold tracking-widest uppercase text-accent">
                      <Maximize2 size={13} />
                      <span>View Fullscreen</span>
                    </span>
                  </div>
                </div>

                {media.caption && (
                  <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-text-secondary flex items-center justify-between">
                    <span className="font-mono text-[10px] text-accent mr-2">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate flex-1 text-text-primary text-[11px] uppercase tracking-wider">
                      {media.caption}
                    </span>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>

        {/* Previous / Next Project Switcher Footer */}
        <nav
          aria-label="Project switcher"
          className="border-t border-white/10 pt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex flex-col items-start border border-white/10 bg-surface-secondary p-6 text-left transition-all duration-300 hover:border-accent hover:bg-surface-elevated"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-text-muted group-hover:text-accent mb-2">
                <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
                <span>Previous Work</span>
              </span>
              <span className="font-display text-lg sm:text-xl font-bold uppercase text-white group-hover:text-accent transition-colors">
                {prevProject.title}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wider mt-1">
                {prevProject.category}
              </span>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex flex-col items-end border border-white/10 bg-surface-secondary p-6 text-right transition-all duration-300 hover:border-accent hover:bg-surface-elevated sm:col-start-2"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-text-muted group-hover:text-accent mb-2">
                <span>Next Work</span>
                <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </span>
              <span className="font-display text-lg sm:text-xl font-bold uppercase text-white group-hover:text-accent transition-colors">
                {nextProject.title}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wider mt-1">
                {nextProject.category}
              </span>
            </button>
          )}
        </nav>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <Lightbox
          items={project.gallery}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
};
