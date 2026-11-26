import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Film, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { profileData } from '../data/profile';
import { projects } from '../data/projects';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      {/* Foundation Welcome / Hero Placeholder (To be elevated in Task 02) */}
      <section className="relative min-h-[85vh] flex flex-col justify-center border-b border-border-subtle/40">
        <div className="site-container py-24 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-100 px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Task 01 Foundation Active</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-[0.95]">
              {profileData.fullName}
            </h1>
            <p className="text-xl sm:text-2xl text-muted font-light max-w-2xl">
              {siteConfig.tagLine}
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4 items-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-black transition-all hover:bg-neutral-300"
            >
              <span>Explore Portfolio</span>
              <ArrowRight size={16} />
            </Link>

            <div className="inline-flex items-center gap-2 rounded-sm border border-border-subtle px-4 py-3 text-xs tracking-wider uppercase text-muted">
              <Film size={14} />
              <span>Cinematic Hero Ready: {siteConfig.heroMedia.desktopVideoMp4}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works Overview Placeholder */}
      <section className="py-24 border-b border-border-subtle/40">
        <div className="site-container space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted mb-2">Selected Cases</p>
              <h2 className="text-3xl font-bold uppercase tracking-tight">Recent Works</h2>
            </div>
            <Link
              to="/work"
              className="text-sm uppercase tracking-wider text-muted hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/work/${project.slug}`}
                className="group block border border-border-subtle bg-surface-100 p-8 rounded-sm transition-all hover:border-border"
              >
                <div className="aspect-[16/10] bg-surface-200 rounded-sm mb-6 flex items-center justify-center border border-border-subtle/60 text-muted-dark text-xs uppercase tracking-widest">
                  [Cover Image Asset Pending: {project.coverImage.src}]
                </div>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-muted">{project.category}</span>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-foreground group-hover:text-neutral-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted line-clamp-2">{project.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Readiness Banner */}
      <section className="py-16 bg-surface-100">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-50 border border-border-subtle text-emerald-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Task 01 Completed
              </h3>
              <p className="text-xs text-muted">
                Routing, strict data architecture, styling tokens, and Lenis ready for Task 02.
              </p>
            </div>
          </div>
          <span className="text-xs text-muted-dark tracking-widest uppercase">
            Awaiting Next Instructions
          </span>
        </div>
      </section>
    </div>
  );
};
