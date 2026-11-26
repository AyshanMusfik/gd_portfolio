import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Layers, Calendar, PenTool, Maximize2 } from 'lucide-react';
import { projects, getProjectBySlug } from '../data/projects';
import { Lightbox } from '../components/portfolio/Lightbox';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="site-container pt-40 pb-32 text-center space-y-6">
        <h1 className="font-display text-3xl font-bold uppercase text-text-primary">
          Project Not Found
        </h1>
        <p className="text-text-secondary text-sm">
          The requested project "{slug}" could not be located in the database.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to All Works</span>
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  return (
    <div className="w-full pt-28 pb-24 min-h-screen bg-black text-text-primary">
      <div className="site-container space-y-16 max-w-6xl">
        {/* Breadcrumb / Back Link */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to All Works</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-text-muted uppercase">
            <span className="text-accent font-bold">
              {String(project.order || currentIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(projects.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Project Header Info */}
        <div className="space-y-8 border-b border-white/10 pb-12">
          <div className="flex flex-wrap items-center gap-4">
            <span className="border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-accent">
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
            <Link
              to={`/work/${prevProject.slug}`}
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
            </Link>
          )}

          {nextProject && (
            <Link
              to={`/work/${nextProject.slug}`}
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
            </Link>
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
