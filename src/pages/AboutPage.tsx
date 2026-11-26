import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { profileData } from '../data/profile';
import { SocialLinks } from '../components/ui/SocialLinks';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // ── GSAP scroll-triggered reveals ──────────────────────────────────────────
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set('.about-reveal', { opacity: 1, y: 0, clearProps: 'all' });
        return;
      }

      // Initial hidden states
      gsap.set('.about-headline-word', { yPercent: 110, opacity: 0 });
      gsap.set('.about-portrait', { opacity: 0, scale: 1.04 });
      gsap.set('.about-reveal', { opacity: 0, y: 32 });
      gsap.set('.about-reveal-fast', { opacity: 0, y: 20 });

      // Hero headline entrance
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to('.about-headline-word', {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.15,
      }).to(
        '.about-portrait',
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' },
        '-=0.6'
      );

      // Scroll-triggered reveals
      gsap.utils.toArray<Element>('.about-reveal').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      gsap.utils.toArray<Element>('.about-reveal-fast').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      });
    },
    { scope: containerRef }
  );

  const primaryExperience = profileData.experience.filter((e) => e.isPrimary);
  const additionalExperience = profileData.experience.filter((e) => !e.isPrimary);

  return (
    <div ref={containerRef} className="bg-black text-text-primary">

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO — Oversized headline + portrait composition
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-end pb-16 pt-32 overflow-hidden">
        {/* Background portrait — right-side composition */}
        <div
          className="about-portrait absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src={profileData.profilePhotoPath}
            alt={`${profileData.fullName} — ${profileData.roleTitle}`}
            className="absolute right-0 top-0 h-full w-auto max-w-[55%] object-cover object-top"
            style={{ objectPosition: 'center top' }}
            loading="eager"
          />
          {/* Left gradient — text readability */}
          <div
            className="absolute inset-y-0 left-0 w-full"
            style={{
              background:
                'linear-gradient(to right, #000000 35%, rgba(0,0,0,0.80) 60%, rgba(0,0,0,0.20) 85%, transparent 100%)',
            }}
          />
          {/* Bottom fade */}
          <div
            className="absolute inset-x-0 bottom-0"
            style={{
              height: '14rem',
              background:
                'linear-gradient(to top, #000000 20%, rgba(0,0,0,0.6) 60%, transparent 100%)',
            }}
          />
          {/* Top fade under nav */}
          <div
            className="absolute inset-x-0 top-0"
            style={{
              height: '8rem',
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Foreground text */}
        <div className="relative z-10 site-container">
          {/* Availability badge */}
          <div className="about-reveal-fast flex items-center gap-2.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-[11px] font-semibold tracking-widest text-text-secondary uppercase">
              {profileData.availability.message}
            </span>
          </div>

          {/* Oversized headline */}
          <div aria-label={profileData.bioHeadline}>
            {profileData.bioHeadline.split(' ').map((word, i) => (
              <div key={i} className="overflow-hidden" style={{ paddingBottom: '0.04em' }}>
                <span
                  className="about-headline-word block font-display font-black uppercase text-text-primary"
                  style={{
                    fontSize: 'clamp(2.8rem, 6.5vw, 7rem)',
                    lineHeight: '0.93',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>

          {/* Name + Title */}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-text-muted mb-1">
                Designer
              </p>
              <p className="font-display text-xl font-bold uppercase text-white">
                {profileData.fullName}
              </p>
            </div>
            <div className="h-8 w-px bg-white/15 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin size={14} className="text-accent shrink-0" />
              <span>{profileData.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          BIO — Introduction paragraph
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                About
              </span>
            </div>
            <div className="md:col-span-9 space-y-5">
              {profileData.bioIntro.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  className="about-reveal text-base sm:text-lg text-text-secondary leading-relaxed font-normal"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SKILLS — Editorial grid
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Creative Skills
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted leading-relaxed max-w-lg">
                A focused set of disciplines developed through real-world projects and professional placements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border border-white/8 overflow-hidden">
            {profileData.skills.map((skill) => (
              <div
                key={skill.id}
                className="about-reveal group bg-black hover:bg-[#0A0A0A] transition-colors duration-300 p-7 border-r border-b border-white/8"
              >
                <span className="text-accent text-[10px] font-mono tracking-widest uppercase block mb-2 opacity-70">
                  ✦
                </span>
                <span className="font-display text-base font-semibold uppercase tracking-tight text-white group-hover:text-accent transition-colors">
                  {skill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SOFTWARE TOOLS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Design Tools
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted">
                Software used professionally across all projects.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            {profileData.softwareTools.map((tool) => (
              <div
                key={tool.id}
                className="about-reveal group relative flex flex-col items-center justify-center gap-3 border border-white/10 bg-[#080808] hover:border-accent/40 transition-all duration-300 p-7 min-w-[160px] flex-1"
                style={{ '--tool-color': tool.brandColor } as React.CSSProperties}
              >
                {/* Software icon using CSS — colored dot + name */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${tool.brandColor}20`, border: `1.5px solid ${tool.brandColor}50` }}
                >
                  <span
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: tool.brandColor }}
                    aria-hidden="true"
                  />
                </div>
                <span className="font-display text-sm font-semibold uppercase tracking-tight text-white group-hover:text-accent transition-colors text-center">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          EXPERIENCE — Interactive editorial timeline
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-14">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Experience
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted">
                Professional placements in graphic design, visual merchandising, and digital marketing.
              </p>
            </div>
          </div>

          {/* Primary (Design) Experience */}
          <div className="space-y-0 mb-16">
            {primaryExperience.map((exp, idx) => (
              <div
                key={exp.id}
                className="about-reveal group border-t border-white/10 last:border-b last:border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 md:py-10 hover:bg-white/[0.02] transition-colors duration-300 cursor-default">
                  {/* Index + Date */}
                  <div className="md:col-span-3 flex md:flex-col gap-4 md:gap-2">
                    <span className="text-[10px] font-mono text-accent font-bold tracking-widest">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] text-text-muted tracking-wide font-mono">
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>

                  {/* Company + Role */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-accent transition-colors mb-1">
                      {exp.company}
                    </h3>
                    <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                      {exp.role}
                    </p>
                  </div>

                  {/* Responsibilities */}
                  <div className="md:col-span-5">
                    <ul className="space-y-1.5">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="text-accent mt-1.5 shrink-0 text-[8px]">■</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {exp.tools && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[10px] font-mono tracking-wider uppercase text-text-muted border border-white/10 px-2 py-0.5"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Experience */}
          {additionalExperience.length > 0 && (
            <div>
              <p className="about-reveal text-[11px] font-bold tracking-widest uppercase text-text-muted mb-6">
                Additional Professional Experience
              </p>
              <div className="space-y-0">
                {additionalExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="about-reveal border-t border-white/5 last:border-b last:border-white/5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 hover:bg-white/[0.015] transition-colors duration-300 cursor-default">
                      <div className="md:col-span-3">
                        <span className="text-[11px] text-text-muted tracking-wide font-mono">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      </div>
                      <div className="md:col-span-4">
                        <h3 className="font-display text-base font-bold uppercase tracking-tight text-white/70 mb-0.5">
                          {exp.company}
                        </h3>
                        <p className="text-xs font-semibold tracking-widest uppercase text-text-muted">
                          {exp.role}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        <ul className="space-y-1">
                          {exp.responsibilities.map((item, i) => (
                            <li key={i} className="text-xs text-text-muted leading-relaxed">
                              — {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          EDUCATION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Education
              </span>
            </div>
            <div className="md:col-span-9" />
          </div>

          <div className="space-y-0">
            {profileData.education.map((edu) => (
              <div
                key={edu.id}
                className="about-reveal border-t border-white/10 last:border-b last:border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 hover:bg-white/[0.02] transition-colors">
                  <div className="md:col-span-3">
                    <span className="text-[11px] font-mono text-text-muted tracking-wide">
                      {edu.period}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-lg font-bold uppercase text-white tracking-tight mb-1">
                      {edu.qualification}
                    </h3>
                    <p className="text-xs text-text-muted tracking-wide">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    {edu.grade && (
                      <span className="inline-block border border-accent/30 bg-accent/8 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-accent">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          STRENGTHS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-10">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Strengths
              </span>
            </div>
            <div className="md:col-span-9" />
          </div>
          <div className="flex flex-wrap gap-3">
            {profileData.strengths.map((strength) => (
              <span
                key={strength.id}
                className="about-reveal-fast inline-flex items-center border border-white/12 bg-black hover:border-accent/50 hover:bg-accent/5 px-5 py-3 text-xs font-semibold tracking-widest uppercase text-text-secondary hover:text-accent transition-all duration-300 cursor-default"
              >
                {strength.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          LANGUAGES
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 border-t border-white/10">
        <div className="site-container">
          <div className="flex flex-wrap items-center gap-8">
            <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent">
              Languages
            </span>
            {profileData.languages.map((lang) => (
              <span
                key={lang}
                className="about-reveal font-display text-sm font-semibold uppercase tracking-widest text-text-secondary"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          CTA — Let's Work Together
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-white/10 bg-[#030303]">
        <div className="site-container text-center space-y-8">
          <div className="overflow-hidden">
            <p
              className="about-reveal font-display font-black uppercase text-text-primary"
              style={{
                fontSize: 'clamp(2rem, 5vw, 5.5rem)',
                lineHeight: '0.95',
                letterSpacing: '-0.03em',
              }}
            >
              LET&rsquo;S WORK TOGETHER.
            </p>
          </div>
          <p className="about-reveal text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
            Open to new creative opportunities, freelance projects, and full-time roles.
          </p>
          <div className="about-reveal flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all duration-250 active:scale-[0.98]"
              style={{
                backgroundColor: '#C6FF00',
                color: '#000000',
                padding: '0.85rem 2rem',
                letterSpacing: '0.12em',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#d4ff26';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#C6FF00';
              }}
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 border border-white/20 bg-transparent text-xs font-semibold tracking-widest uppercase text-text-primary hover:border-white/40 hover:bg-white/5 transition-all duration-250"
              style={{ padding: '0.85rem 2rem' }}
            >
              <span>VIEW WORK</span>
            </Link>
            {profileData.cvFilePath && (
              <a
                href={profileData.cvFilePath}
                download="Ayshan_Musfik_Graphic_Designer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 bg-transparent text-xs font-semibold tracking-widest uppercase text-text-primary hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-250"
                style={{ padding: '0.85rem 2rem' }}
                aria-label="Download CV PDF"
              >
                <span>DOWNLOAD CV</span>
              </a>
            )}
          </div>

          {/* Inline contact details */}
          <div className="about-reveal flex flex-wrap items-center justify-center gap-6 pt-4">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors"
            >
              <Mail size={13} className="text-accent" />
              <span>{profileData.email}</span>
            </a>
            <a
              href={`tel:${profileData.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors"
            >
              <Phone size={13} className="text-accent" />
              <span>{profileData.phone}</span>
            </a>
          </div>

          {/* Social icons */}
          <div className="about-reveal flex justify-center pt-2">
            <SocialLinks size="lg" showLabels />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
