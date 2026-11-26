import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export const WorkPage: React.FC = () => {
  return (
    <div className="w-full py-20">
      <div className="site-container space-y-12">
        {/* Page Header */}
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-muted">Archive & Index</p>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Portfolio Work
          </h1>
          <p className="text-muted text-base leading-relaxed">
            Curated archive of brand identities, editorial publications, poster designs, and digital experiences.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              className="group block border border-border-subtle bg-surface-100 p-6 rounded-sm transition-all hover:border-foreground/30"
            >
              <div className="aspect-[4/3] bg-surface-200 rounded-sm mb-5 flex items-center justify-center border border-border-subtle/50 text-muted-dark text-xs uppercase tracking-widest text-center px-4">
                [Asset: {project.coverImage.src}]
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted tracking-wider uppercase">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="text-lg font-bold uppercase tracking-tight text-foreground group-hover:text-neutral-300 transition-colors">
                  {project.title}
                </h2>
                <p className="text-xs text-muted leading-relaxed line-clamp-2">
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
