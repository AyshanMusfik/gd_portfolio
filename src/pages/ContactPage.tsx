import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profileData } from '../data/profile';
import { SocialLinks } from '../components/ui/SocialLinks';

gsap.registerPlugin(useGSAP);

export const ContactPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  // ── Copy email to clipboard ───────────────────────────────────────────────
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Fallback: select text
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  // ── Entrance animation ────────────────────────────────────────────────────
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(['.contact-reveal', '.contact-portrait'], { opacity: 1, y: 0, scale: 1, clearProps: 'all' });
        return;
      }

      gsap.set('.contact-headline-word', { yPercent: 110, opacity: 0 });
      gsap.set('.contact-reveal', { opacity: 0, y: 28 });
      gsap.set('.contact-portrait', { opacity: 0, scale: 1.04 });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to('.contact-portrait', { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, 0)
        .to(
          '.contact-headline-word',
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.07,
            delay: 0.1,
          },
          0
        )
        .to(
          '.contact-reveal',
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          '-=0.5'
        );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-black text-text-primary min-h-screen">

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO — Oversized headline + editorial portrait
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-36 pb-20 border-b border-white/10 overflow-hidden">
        {/* Background portrait layer — right-aligned, fades into pure black */}
        {profileData.contactPhotoPath && (
          <div
            className="contact-portrait absolute inset-0 pointer-events-none select-none"
            aria-hidden="true"
          >
            <img
              src={profileData.contactPhotoPath}
              alt={`${profileData.fullName} — ${profileData.roleTitle}`}
              className="absolute right-0 top-0 h-full w-auto max-w-[85%] sm:max-w-[65%] lg:max-w-[55%] object-cover object-top opacity-75 sm:opacity-90"
              loading="eager"
            />
            {/* Left gradient — text readability */}
            <div
              className="absolute inset-y-0 left-0 w-full"
              style={{
                background:
                  'linear-gradient(to right, #000000 32%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.20) 85%, transparent 100%)',
              }}
            />
            {/* Bottom fade */}
            <div
              className="absolute inset-x-0 bottom-0"
              style={{
                height: '12rem',
                background:
                  'linear-gradient(to top, #000000 15%, rgba(0,0,0,0.55) 55%, transparent 100%)',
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
        )}

        <div className="relative z-10 site-container">
          {/* Availability badge */}
          <div className="contact-reveal flex items-center gap-2.5 mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-[11px] font-semibold tracking-widest text-text-secondary uppercase">
              {profileData.availability.message}
            </span>
          </div>

          {/* Headline */}
          <div aria-label="Let's create something great">
            {['LET\'S', 'CREATE', 'SOMETHING', 'GREAT.'].map((word, i) => (
              <div key={i} className="overflow-hidden" style={{ paddingBottom: '0.04em' }}>
                <span
                  className="contact-headline-word block font-display font-black uppercase text-text-primary"
                  style={{
                    fontSize: 'clamp(2.8rem, 7vw, 8rem)',
                    lineHeight: '0.92',
                    letterSpacing: '-0.035em',
                  }}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>

          {/* Supporting copy */}
          <p className="contact-reveal mt-10 max-w-xl text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
            Have a project in mind or looking for a creative graphic designer to join your team?
            I&rsquo;d love to hear from you.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          CONTACT DETAILS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Email */}
            <div className="contact-reveal group border border-white/10 bg-[#080808] p-8 hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 border border-accent/30 bg-accent/10 flex items-center justify-center">
                  <Mail size={15} className="text-accent" />
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-text-muted">
                  Email
                </span>
              </div>
              <a
                href={`mailto:${profileData.email}`}
                className="block font-display text-base font-semibold text-white hover:text-accent transition-colors mb-4 break-all"
                aria-label={`Send email to ${profileData.email}`}
              >
                {profileData.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase transition-all duration-200 border px-3 py-1.5 ${
                  emailCopied
                    ? 'border-accent/50 bg-accent/10 text-accent'
                    : 'border-white/10 text-text-muted hover:border-white/25 hover:text-text-secondary'
                }`}
                aria-label="Copy email address"
              >
                {emailCopied ? (
                  <>
                    <Check size={11} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="contact-reveal group border border-white/10 bg-[#080808] p-8 hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 border border-accent/30 bg-accent/10 flex items-center justify-center">
                  <Phone size={15} className="text-accent" />
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-text-muted">
                  Phone
                </span>
              </div>
              <a
                href={`tel:${profileData.phone.replace(/\s/g, '')}`}
                className="block font-display text-base font-semibold text-white hover:text-accent transition-colors"
                aria-label={`Call ${profileData.phone}`}
              >
                {profileData.phone}
              </a>
              <p className="text-xs text-text-muted mt-2">
                Available for calls during business hours (Sri Lanka time)
              </p>
            </div>

            {/* Location */}
            <div className="contact-reveal group border border-white/10 bg-[#080808] p-8 hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 border border-accent/30 bg-accent/10 flex items-center justify-center">
                  <MapPin size={15} className="text-accent" />
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-text-muted">
                  Location
                </span>
              </div>
              <p className="font-display text-base font-semibold text-white">
                {profileData.location}
              </p>
              <p className="text-xs text-text-muted mt-2">
                Available for remote work and local opportunities
              </p>
            </div>

            {/* Social Profiles */}
            <div className="contact-reveal group border border-white/10 bg-[#080808] p-8 hover:border-accent/40 transition-all duration-300 md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 border border-accent/30 bg-accent/10 flex items-center justify-center">
                  <span className="text-accent text-xs font-bold">↗</span>
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-text-muted">
                  Social Profiles
                </span>
              </div>
              <SocialLinks size="lg" showLabels className="flex-col items-start gap-4" />
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          DIRECT EMAIL CTA — Large primary action
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="contact-reveal text-[11px] font-bold tracking-widest uppercase text-accent mb-6">
              Ready to start?
            </p>
            <p className="contact-reveal font-display text-2xl sm:text-3xl font-black uppercase text-white leading-tight tracking-tight mb-8">
              Send me a message directly
            </p>
            <div className="contact-reveal flex flex-wrap gap-4">
              <a
                href={`mailto:${profileData.email}?subject=Project%20Inquiry`}
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all duration-250 active:scale-[0.98]"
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
                aria-label="Open email client to contact Ayshan"
              >
                <span>SEND EMAIL</span>
                <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {/* Show CV download only when CV file is available */}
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
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          BOTTOM PERSONAL DETAILS STRIP
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="contact-reveal">
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted mb-2">Designer</p>
              <p className="text-sm font-semibold text-text-primary">{profileData.fullName}</p>
            </div>
            <div className="contact-reveal">
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted mb-2">Role</p>
              <p className="text-sm font-semibold text-text-primary">{profileData.roleTitle}</p>
            </div>
            <div className="contact-reveal">
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted mb-2">Location</p>
              <p className="text-sm font-semibold text-text-primary">{profileData.location}</p>
            </div>
            <div className="contact-reveal">
              <p className="text-[10px] font-bold tracking-widest uppercase text-text-muted mb-2">Languages</p>
              <p className="text-sm font-semibold text-text-primary">{profileData.languages.join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Back to work link */}
      <div className="border-t border-white/5 py-8">
        <div className="site-container flex justify-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-text-muted hover:text-accent transition-colors"
          >
            <span>View Portfolio</span>
            <ArrowUpRight size={12} className="text-accent" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
