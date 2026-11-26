import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw, Volume2, VolumeX, Radio } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siteConfig } from '../data/siteConfig';

// Register GSAP plugins
gsap.registerPlugin(useGSAP);

// ─── Audio state ──────────────────────────────────────────────────────────────
// Sound always initialises ON every page load — no localStorage persistence.
// Users can mute/unmute within a session; preference resets on reload by design.
// 'on'      — audio actually playing unmuted
// 'off'     — user explicitly muted
// 'blocked' — user wants sound but browser blocked unmuted autoplay → show ENABLE SOUND
type AudioState = 'on' | 'off' | 'blocked';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoHasEnded, setVideoHasEnded] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  // Always start with sound ON — no saved preference read on load
  const [userWantsSound, setUserWantsSound] = useState(true);
  const [audioState, setAudioState] = useState<AudioState>('blocked');

  const { heroContent, heroMedia } = siteConfig;

  // ── Video end: hold final frame ───────────────────────────────────────────
  const handleVideoEnded = useCallback(() => {
    setVideoHasEnded(true);
    videoRef.current?.pause();
  }, []);

  const handleVideoError = useCallback(() => {
    setVideoAvailable(false);
  }, []);

  // ── Autoplay strategy on mount ────────────────────────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlayback = async () => {
      if (userWantsSound) {
        // Attempt unmuted autoplay first
        video.muted = false;
        try {
          await video.play();
          setAudioState('on');
          return;
        } catch {
          // Browser blocked unmuted — fall through to muted
        }
      }
      // Muted autoplay (always succeeds in modern browsers)
      video.muted = true;
      try {
        await video.play();
      } catch {
        // Even muted blocked — video will play on first user gesture
      }
      setAudioState(userWantsSound ? 'blocked' : 'off');
    };

    startPlayback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentionally runs once on mount

  // ── First-interaction: automatically enable sound when browser blocked autoplay ──
  // Fires on ANY user gesture anywhere on the page (click, tap, or keydown).
  // Does NOT require the sound button to be clicked.
  // Once sound is enabled or user has manually muted, the listeners are removed.
  useEffect(() => {
    if (audioState !== 'blocked') return;

    const enableSound = () => {
      const video = videoRef.current;
      if (!video) return;
      // Always unmute — even if video has ended, so replay plays with sound
      video.muted = false;
      setAudioState('on');
    };

    const handleAndCleanup = () => {
      enableSound();
      // Remove all three listeners as soon as any one fires
      document.removeEventListener('click',      handleAndCleanup);
      document.removeEventListener('touchstart', handleAndCleanup);
      document.removeEventListener('keydown',    handleAndCleanup);
    };

    document.addEventListener('click',      handleAndCleanup, { passive: true });
    document.addEventListener('touchstart', handleAndCleanup, { passive: true });
    document.addEventListener('keydown',    handleAndCleanup);

    // Effect teardown: remove listeners if audioState changes before first gesture
    return () => {
      document.removeEventListener('click',      handleAndCleanup);
      document.removeEventListener('touchstart', handleAndCleanup);
      document.removeEventListener('keydown',    handleAndCleanup);
    };
  }, [audioState]);

  // ── Sound toggle ──────────────────────────────────────────────────────────
  const toggleSound = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (audioState === 'on') {
      // User mutes for this session — do NOT persist across reloads
      video.muted = true;
      setAudioState('off');
      setUserWantsSound(false);
    } else {
      // 'off' or 'blocked' → user wants to enable sound this session
      video.muted = false;
      setUserWantsSound(true);
      if (video.paused || video.ended) {
        setAudioState('off'); // no active audio if video has stopped
      } else {
        setAudioState('on');
      }
    }
  }, [audioState]);

  // ── Replay ────────────────────────────────────────────────────────────────
  const handleReplayVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setVideoHasEnded(false);
    video.muted = audioState !== 'on';
    try {
      await video.play();
      if (!video.muted) setAudioState('on');
    } catch (err) {
      console.warn('Replay failed:', err);
    }
  }, [audioState]);

  // ── GSAP Entrance Timeline ────────────────────────────────────────────────
  useGSAP(
    () => {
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
          { opacity: 1, y: 0, yPercent: 0, clearProps: 'all' }
        );
        return;
      }

      // Set initial invisible states to prevent FOUC before GSAP kicks in
      gsap.set('.hero-cta-group', { opacity: 0, y: 18 });
      gsap.set('.hero-bottom-controls', { opacity: 0, y: 10 });
      gsap.set('.hero-availability', { opacity: 0, y: 15 });
      gsap.set('.hero-headline-line', { yPercent: 110, opacity: 0 });
      gsap.set('.hero-supporting-line', { opacity: 0, y: 14 });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.to('.hero-availability', { opacity: 1, y: 0, duration: 0.6, delay: 0.1 })
        .to(
          '.hero-headline-line',
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
          '-=0.35'
        )
        .to(
          '.hero-supporting-line',
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 },
          '-=0.5'
        )
        .to('.hero-cta-group', { opacity: 1, y: 0, duration: 0.65 }, '-=0.4')
        .to('.hero-bottom-controls', { opacity: 1, y: 0, duration: 0.55 }, '-=0.35');
    },
    { scope: containerRef }
  );

  // ── Sound control UI ──────────────────────────────────────────────────────
  const soundLabel =
    audioState === 'on' ? 'SOUND ON' : audioState === 'blocked' ? 'ENABLE SOUND' : 'SOUND OFF';
  const SoundIcon = audioState === 'on' ? Volume2 : audioState === 'blocked' ? Radio : VolumeX;
  const soundIsActive = audioState === 'on' || audioState === 'blocked';

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <section
      ref={containerRef}
      className="relative w-full bg-black text-text-primary overflow-hidden"
      style={{ height: '100svh', minHeight: '580px' }}
      aria-label="Introduction & Character Showcase"
    >
      {/* ── LAYER 2: Full-width cinematic video — no cropping ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        {videoAvailable ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: 'contain',
              objectPosition: 'center right',
            }}
            playsInline
            preload="auto"
            poster={heroMedia.posterFallbackPng || undefined}
            onEnded={handleVideoEnded}
            onError={handleVideoError}
          >
            {heroMedia.desktopVideoWebm && (
              <source src={heroMedia.desktopVideoWebm} type="video/webm" />
            )}
            <source src={heroMedia.desktopVideoMp4} type="video/mp4" />
          </video>
        ) : (
          <img
            src={heroMedia.posterFallbackPng}
            alt=""
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: 'contain', objectPosition: 'center right' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}

        {/* ── LAYER 3: Minimal contrast vignettes ── */}

        {/* Desktop: left gradient — 55% wide, light touch so right-side character stays vivid */}
        <div
          className="hidden md:block absolute inset-y-0 left-0 z-10"
          style={{
            width: '58%',
            background:
              'linear-gradient(to right, #000000 25%, rgba(0,0,0,0.80) 55%, rgba(0,0,0,0.30) 80%, transparent 100%)',
          }}
        />

        {/* Mobile: moderate overlay — video remains visible */}
        <div
          className="md:hidden absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.75) 100%)',
          }}
        />

        {/* Bottom fade into marquee section */}
        <div
          className="absolute inset-x-0 bottom-0 z-10"
          style={{
            height: '10rem',
            background: 'linear-gradient(to top, #000000 15%, rgba(0,0,0,0.55) 60%, transparent 100%)',
          }}
        />

        {/* Top fade under navbar */}
        <div
          className="absolute inset-x-0 top-0 z-10"
          style={{
            height: '6rem',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.70) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── LAYERS 4 & 5: Typography, CTAs, Controls ── */}
      <div className="relative z-20 flex flex-col h-full">

        {/* Navbar spacer */}
        <div className="shrink-0" style={{ height: 'clamp(4.5rem, 8vh, 6.5rem)' }} />

        {/* Main content area — centred vertically in remaining space */}
        <div className="site-container flex-1 flex flex-col justify-center">
          <div
            className="flex flex-col max-w-xl lg:max-w-2xl"
            style={{ gap: 'clamp(1rem, 2.2vh, 1.75rem)' }}
          >

            {/* Availability badge */}
            {heroContent.availability.isAvailable && (
              <div className="hero-availability flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest text-text-secondary uppercase">
                  {heroContent.availability.text}
                </span>
              </div>
            )}

            {/* Display headline — GSAP line-by-line reveal */}
            <div aria-label="Hero Title">
              {heroContent.headlineLines.map((line, index) => (
                <div
                  key={index}
                  className="overflow-hidden"
                  style={{ paddingBottom: '0.06em' }}
                >
                  <span
                    className="hero-headline-line block font-display font-bold uppercase text-text-primary"
                    style={{
                      fontSize: 'clamp(2.4rem, 5.2vw, 5.5rem)',
                      lineHeight: '0.95',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Supporting copy */}
            <div className="flex flex-col" style={{ gap: '0.15rem' }}>
              {heroContent.supportingLines.map((line, index) => (
                <p
                  key={index}
                  className="hero-supporting-line font-normal"
                  style={{
                    fontSize: 'clamp(0.875rem, 1.2vw, 1.0625rem)',
                    lineHeight: '1.55',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* CTAs */}
            <div className="hero-cta-group flex flex-wrap items-center gap-3 pt-1">

              {/* Primary — acid lime, always visible */}
              <Link
                to={heroContent.primaryCta.path}
                className="group inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all duration-250 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                style={{
                  backgroundColor: '#C6FF00',
                  color: '#000000',
                  padding: '0.75rem 1.5rem',
                  letterSpacing: '0.12em',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#d4ff26';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#C6FF00';
                }}
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {/* Secondary — ghost outline */}
              <a
                href={heroContent.secondaryCta.path}
                className="group inline-flex items-center gap-2 border border-white/20 bg-transparent text-xs font-semibold tracking-widest uppercase text-text-primary transition-all duration-250 hover:border-white/40 hover:bg-white/5 active:scale-[0.98]"
                style={{ padding: '0.75rem 1.5rem', letterSpacing: '0.12em' }}
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── LAYER 5: Bottom controls strip ── */}
        <div className="site-container shrink-0" style={{ paddingBottom: 'clamp(1.25rem, 3vh, 2rem)' }}>
          <div
            className="hero-bottom-controls flex items-center justify-between border-t pt-3.5"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}
          >

            {/* Scroll indicator */}
            <div className="flex items-center gap-3 select-none">
              <div
                className="flex justify-center pt-1.5"
                style={{
                  width: '1.25rem',
                  height: '2rem',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '9999px',
                }}
              >
                <span className="w-px h-1.5 bg-accent rounded-full animate-bounce" />
              </div>
              <span className="hidden sm:block text-[10px] font-medium tracking-widest uppercase text-text-muted">
                {heroContent.scrollIndicatorText}
              </span>
            </div>

            {/* Right: Replay + Sound */}
            <div className="flex items-center gap-4 sm:gap-5">

              {/* Replay button */}
              <button
                type="button"
                onClick={handleReplayVideo}
                className={`group inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium tracking-widest uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  videoHasEnded ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                }`}
                aria-label="Replay cinematic entrance"
              >
                <RotateCcw
                  size={11}
                  aria-hidden="true"
                  className={`transition-transform duration-300 group-hover:-rotate-180 ${
                    videoHasEnded ? 'text-accent' : 'text-text-muted'
                  }`}
                />
                <span className="hidden xs:inline">Replay</span>
              </button>

              {/* Sound toggle — 3 states */}
              <button
                type="button"
                onClick={toggleSound}
                className={`group inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  soundIsActive
                    ? 'border-accent/35 bg-accent/5 text-accent hover:border-accent/60'
                    : 'border-white/10 bg-black/40 text-text-primary hover:border-white/25 hover:text-text-primary'
                }`}
                aria-pressed={audioState === 'on'}
                aria-label={soundLabel}
              >
                <SoundIcon
                  size={11}
                  aria-hidden="true"
                  className={`shrink-0 ${soundIsActive ? 'text-accent' : 'text-text-muted'}`}
                />
                <span>{soundLabel}</span>

                {/* Animated waveform — only when actively playing with sound */}
                {audioState === 'on' && !videoHasEnded && (
                  <span
                    className="flex items-end gap-px ml-0.5"
                    style={{ height: '11px' }}
                    aria-hidden="true"
                  >
                    {[6, 10, 7, 11, 5].map((h, i) => (
                      <span
                        key={i}
                        className="bg-accent animate-pulse"
                        style={{
                          width: '1.5px',
                          height: `${h}px`,
                          animationDelay: `${i * 80}ms`,
                          borderRadius: '1px',
                        }}
                      />
                    ))}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
