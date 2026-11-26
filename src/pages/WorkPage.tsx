import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export const WorkPage: React.FC = () => {
  return (
    <div className="w-full pt-32 pb-24 min-h-screen bg-black">
      <div className="site-container space-y-12">
        {/* Page Header */}
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-text-muted">
            Archive & Index
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-text-primary">
            Portfolio Work
          </h1>
          <p className="text-text-secondary text-base leading-relaxed">
            Curated archive of brand identities, editorial publications, poster designs, and digital experiences.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              className="group block border border-border-subtle bg-surface-secondary p-6 rounded-none transition-all duration-300 hover:border-accent"
            >
              <div className="aspect-[4/3] bg-surface-elevated mb-5 flex items-center justify-center border border-border-subtle text-text-muted text-xs uppercase tracking-widest text-center px-4">
                [Asset: {project.coverImage.src}]
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-text-muted tracking-widest uppercase">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="font-display text-lg font-bold uppercase tracking-tight text-text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                  {project.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
