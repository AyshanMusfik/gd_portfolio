import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siteConfig } from '../data/siteConfig';

// Register GSAP plugins
gsap.registerPlugin(useGSAP);

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Video State
  const [isMuted, setIsMuted] = useState(true);
  const [videoHasEnded, setVideoHasEnded] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);

  const { heroContent, heroMedia } = siteConfig;

  // Handle video end: hold final frame, do not loop, do not fade to black
  const handleVideoEnded = () => {
    setVideoHasEnded(true);
    if (videoRef.current) {
      // Pause at final frame to ensure frame is held and does not jump or reset
      videoRef.current.pause();
    }
  };

  // Replay entrance video
  const handleReplayVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setVideoHasEnded(false);
      videoRef.current
        .play()
        .catch((err) => {
          console.warn('Replay failed:', err);
        });
    }
  };

  // Toggle Sound with explicit user interaction
  const toggleSound = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  // Video error handling (graceful fallback if media not yet present)
  const handleVideoError = () => {
    setVideoAvailable(false);
  };

  // GSAP Coordinated Entrance Timeline
  useGSAP(
    () => {
      // Respect prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(
          [
            '.hero-availability',
            '.hero-headline-line',
            '.hero-supporting-line',
            '.hero-cta-group',
            '.hero-bottom-controls',
          ],
          { opacity: 1, y: 0, clearProps: 'all' }
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      // Immediate visual presence: background and video container are rendered instantly
      tl.fromTo(
        '.hero-availability',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.15 }
      )
        .fromTo(
          '.hero-headline-line',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
          },
          '-=0.4'
        )
        .fromTo(
          '.hero-supporting-line',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          '-=0.5'
        )
        .fromTo(
          '.hero-cta-group',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          '-=0.4'
        )
        .fromTo(
          '.hero-bottom-controls',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          '-=0.3'
        );
    },
    { scope: containerRef }
  );

  // Autoplay attempt on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((_err) => {
          // Autoplay rejection is handled gracefully
        });
      }
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[100svh] bg-black text-text-primary flex flex-col justify-between overflow-hidden pt-28 pb-8 md:pt-32 md:pb-12"
      aria-label="Introduction & Character Showcase"
    >
      {/* LAYER 1 & 2: PURE BLACK CANVAS + CINEMATIC CHARACTER VIDEO */}
      <div
        className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-end overflow-hidden"
        aria-hidden="true"
      >
        {videoAvailable ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover object-center md:object-right-top md:w-[62%] lg:w-[58%] opacity-90 transition-opacity duration-700"
            playsInline
            muted={isMuted}
            preload="auto"
            poster={heroMedia.posterFallbackWebp}
            onEnded={handleVideoEnded}
            onError={handleVideoError}
          >
            <source src={heroMedia.desktopVideoWebm} type="video/webm" />
            <source src={heroMedia.desktopVideoMp4} type="video/mp4" />
          </video>
        ) : (
          /* Graceful Editorial Fallback if video files are still being uploaded */
          <div className="relative w-full h-full md:w-[60%] flex items-center justify-center opacity-80">
            <img
              src={heroMedia.posterFallbackWebp}
              alt=""
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.endsWith(heroMedia.posterFallbackPng)) {
                  target.src = heroMedia.posterFallbackPng;
                } else {
                  target.style.display = 'none';
                }
              }}
              className="w-full h-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        )}

        {/* LAYER 3: CONTRAST VIGNETTES TO PROTECT TYPOGRAPHIC LEGIBILITY */}
        {/* Left-to-Right contrast gradient on desktop: ensures left typography is razor sharp */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent w-[65%]" />
        {/* Bottom vignette: blends smoothly into services marquee */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/70 to-transparent" />
        {/* Top subtle vignette under navbar */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent" />
        {/* Mobile top-to-bottom contrast overlay */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
      </div>

      {/* LAYER 4: HERO TYPOGRAPHY & CALL-TO-ACTION */}
      <div className="site-container relative z-10 my-auto w-full">
        <div className="max-w-2xl lg:max-w-3xl space-y-8 md:space-y-10">
          {/* Availability Indicator */}
          {heroContent.availability.isAvailable && (
            <div className="hero-availability flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-text-secondary uppercase">
                {heroContent.availability.text}
              </span>
            </div>
          )}

          {/* Main Headline (Line-by-line reveal with overflow masks) */}
          <div className="space-y-1" aria-label="Hero Title">
            {heroContent.headlineLines.map((line, index) => (
              <div key={index} className="overflow-hidden py-0.5">
                <span className="hero-headline-line block font-display hero-display-title text-text-primary">
                  {line}
                </span>
              </div>
            ))}
          </div>

          {/* Supporting Copy */}
          <div className="space-y-1 max-w-lg">
            {heroContent.supportingLines.map((line, index) => (
              <p
                key={index}
                className="hero-supporting-line hero-lead-text font-normal"
              >
                {line}
              </p>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hero-cta-group flex flex-wrap items-center gap-4 pt-2">
            {/* Primary CTA */}
            <Link
              to={heroContent.primaryCta.path}
              className="group relative inline-flex items-center gap-3 border border-white/20 bg-text-primary px-7 py-3.5 text-xs font-bold tracking-widest uppercase text-black transition-all duration-300 hover:bg-accent hover:border-accent hover:text-black active:scale-[0.98]"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary CTA */}
            <a
              href={heroContent.secondaryCta.path}
              className="group relative inline-flex items-center gap-2 border border-white/15 bg-transparent px-6 py-3.5 text-xs font-semibold tracking-widest uppercase text-text-primary transition-all duration-300 hover:border-white/35 hover:bg-white/5 active:scale-[0.98]"
            >
              <span>{heroContent.secondaryCta.label}</span>
            </a>
          </div>
        </div>
      </div>

      {/* LAYER 5: INTERACTIVE BOTTOM CONTROLS (SCROLL INDICATOR, SOUND, REPLAY) */}
      <div className="site-container relative z-10 w-full pt-8">
        <div className="hero-bottom-controls flex items-end justify-between border-t border-white/10 pt-4 text-xs text-text-secondary">
          {/* Scroll Indicator (Bottom Left) */}
          <div className="flex items-center gap-3 select-none">
            <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
              <span className="w-1 h-1.5 bg-accent rounded-full animate-bounce" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-text-muted">
              {heroContent.scrollIndicatorText}
            </span>
          </div>

          {/* Audio & Replay Controls (Bottom Right) */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Replay Entrance Video */}
            <button
              type="button"
              onClick={handleReplayVideo}
              className={`group inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium tracking-widest uppercase transition-colors focus:outline-none ${
                videoHasEnded
                  ? 'text-accent hover:text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Replay cinematic character entrance"
              aria-label="Replay cinematic character entrance"
            >
              <RotateCcw
                size={12}
                className="transition-transform duration-300 group-hover:-rotate-90 text-text-muted group-hover:text-accent"
              />
              <span className="hidden xs:inline">Replay</span>
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              className="group inline-flex items-center gap-2 border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-text-primary hover:border-accent hover:text-accent transition-all focus:outline-none"
              aria-pressed={!isMuted}
              aria-label={isMuted ? 'Turn video sound on' : 'Turn video sound off'}
            >
              {isMuted ? (
                <>
                  <VolumeX size={13} className="text-text-muted group-hover:text-accent" />
                  <span>SOUND OFF</span>
                </>
              ) : (
                <>
                  <Volume2 size={13} className="text-accent" />
                  <span>SOUND ON</span>
                  {/* Minimal 3-bar soundwave indicator */}
                  <span className="flex items-center gap-0.5 h-3 ml-0.5" aria-hidden="true">
                    <span className="w-0.5 h-2 bg-accent animate-pulse" />
                    <span className="w-0.5 h-3 bg-accent animate-pulse delay-75" />
                    <span className="w-0.5 h-1.5 bg-accent animate-pulse delay-150" />
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
