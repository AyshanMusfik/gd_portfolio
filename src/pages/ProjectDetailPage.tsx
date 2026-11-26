import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Calendar, Layers, PenTool } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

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

  return (
    <div className="w-full pt-32 pb-24 min-h-screen bg-black">
      <div className="site-container space-y-12">
        {/* Breadcrumb / Back Link */}
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Archive</span>
        </Link>

        {/* Project Header */}
        <div className="space-y-6 max-w-4xl border-b border-border-subtle pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-border-subtle bg-surface-secondary px-3 py-1 text-xs uppercase tracking-widest text-text-secondary">
              {project.category}
            </span>
            <span className="text-xs text-text-muted uppercase tracking-widest">
              {project.year}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-text-primary">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-text-secondary font-light leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Project Meta Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-6 border-b border-border-subtle text-sm">
          {project.client?.name && (
            <div className="space-y-1">
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-muted">
                <Layers size={14} /> Client / Studio
              </span>
              <p className="font-medium text-text-primary">{project.client.name}</p>
            </div>
          )}

          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-muted">
              <Calendar size={14} /> Year
            </span>
            <p className="font-medium text-text-primary">{project.year}</p>
          </div>

          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-muted">
              <PenTool size={14} /> Tools & Software
            </span>
            <p className="font-medium text-text-primary">{project.tools.join(', ')}</p>
          </div>

          {project.externalLinks && project.externalLinks.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-wider text-text-muted">External Links</span>
              <div className="flex flex-col gap-1">
                {project.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={12} className="text-accent" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Narrative / Detailed Description */}
        <div className="max-w-3xl space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-text-muted">Project Overview</h2>
          <p className="text-base text-text-secondary leading-relaxed whitespace-pre-line">
            {project.detailedDescription}
          </p>
        </div>

        {/* Gallery Placeholders */}
        <div className="space-y-8 pt-8">
          <h2 className="text-xs uppercase tracking-widest text-text-muted">Project Visuals</h2>
          <div className="grid grid-cols-1 gap-8">
            {project.gallery.map((media) => (
              <div
                key={media.id}
                className="border border-border-subtle bg-surface-secondary p-4 space-y-3"
              >
                <div className="aspect-[16/9] bg-surface-elevated flex items-center justify-center border border-border-subtle text-text-muted text-xs uppercase tracking-widest text-center px-4">
                  [Visual Asset Placeholder: {media.url}]
                </div>
                {media.caption && (
                  <p className="text-xs text-text-secondary italic">{media.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
