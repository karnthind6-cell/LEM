'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  MoveHorizontal,
  TrendingUp,
  TrendingDown,
  SlidersHorizontal,
  Film,
} from 'lucide-react';

export interface BeforeAfterComparison {
  beforeImage: string;
  afterImage: string;
  beforeHeadline: string;
  beforePoints: string[];
  afterHeadline: string;
  afterPoints: string[];
}

interface SubServiceVideoPlayerProps {
  mp4: string;
  webm?: string;
  poster: string;
  title: string;
  tagline: string;
  beforeAfter?: BeforeAfterComparison;
}

interface DashboardSpec {
  channelLabel: string;
  beforeKpis: { label: string; value: string }[];
  afterKpis: { label: string; value: string }[];
}

function getDashboardSpec(title: string): DashboardSpec {
  const t = title.toLowerCase();
  if (t.includes('seo') || t.includes('search') || t.includes('local') || t.includes('link')) {
    return {
      channelLabel: 'ORGANIC SEARCH & RANKINGS',
      beforeKpis: [
        { label: 'Avg Rank', value: '#18+' },
        { label: 'Organic Visits', value: '140/mo' },
        { label: 'Map Calls', value: '6/mo' },
      ],
      afterKpis: [
        { label: 'Avg Rank', value: 'Top 3' },
        { label: 'Organic Visits', value: '4,280/mo' },
        { label: 'Map Calls', value: '68+/mo' },
      ],
    };
  }
  if (t.includes('ad') || t.includes('ppc') || t.includes('pixel') || t.includes('budget') || t.includes('creative')) {
    return {
      channelLabel: 'PAID ADS & ROAS DASHBOARD',
      beforeKpis: [
        { label: 'Ad CTR', value: '0.5%' },
        { label: 'Blended ROAS', value: '1.2x' },
        { label: 'Cost / Lead', value: '$54' },
      ],
      afterKpis: [
        { label: 'Ad CTR', value: '3.4%' },
        { label: 'Blended ROAS', value: '3.8x' },
        { label: 'Cost / Lead', value: '$24' },
      ],
    };
  }
  if (
    t.includes('social') ||
    t.includes('instagram') ||
    t.includes('facebook') ||
    t.includes('linkedin') ||
    t.includes('youtube') ||
    t.includes('pinterest') ||
    t.includes('community') ||
    t.includes('content')
  ) {
    return {
      channelLabel: 'SOCIAL REACH & ENGAGEMENT',
      beforeKpis: [
        { label: 'Monthly Reach', value: '1.4K' },
        { label: 'Avg Reply', value: '48 hrs' },
        { label: 'Profile Clicks', value: '32/mo' },
      ],
      afterKpis: [
        { label: 'Monthly Reach', value: '46.8K' },
        { label: 'Avg Reply', value: '< 15 min' },
        { label: 'Profile Clicks', value: '640+/mo' },
      ],
    };
  }
  if (t.includes('email') || t.includes('flow') || t.includes('template') || t.includes('list')) {
    return {
      channelLabel: 'EMAIL & RETENTION METRICS',
      beforeKpis: [
        { label: 'Open Rate', value: '9.2%' },
        { label: 'Click Rate', value: '0.4%' },
        { label: 'Flow Revenue', value: '0%' },
      ],
      afterKpis: [
        { label: 'Open Rate', value: '44.6%' },
        { label: 'Click Rate', value: '4.8%' },
        { label: 'Flow Revenue', value: '32%' },
      ],
    };
  }
  return {
    channelLabel: 'WEBSITE SPEED & CONVERSIONS',
    beforeKpis: [
      { label: 'Mobile Load', value: '4.4s' },
      { label: 'Speed Score', value: '52/100' },
      { label: 'Lead Conv.', value: '1.1%' },
    ],
    afterKpis: [
      { label: 'Mobile Load', value: '0.4s' },
      { label: 'Speed Score', value: '99/100' },
      { label: 'Lead Conv.', value: '4.6%' },
    ],
  };
}

export function SubServiceVideoPlayer({
  mp4,
  webm,
  poster,
  title,
  tagline,
  beforeAfter,
}: SubServiceVideoPlayerProps) {
  const spec = getDashboardSpec(title);
  const videoRef = useRef<HTMLVideoElement>(null);
  const compareContainerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<'compare' | 'video'>(beforeAfter ? 'compare' : 'video');
  const [sliderPos, setSliderPos] = useState<number>(80);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  // Automatic smooth sweep when page loads so visitors immediately witness Before -> After
  useEffect(() => {
    if (!beforeAfter || mode !== 'compare' || hasInteracted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSliderPos(50);
      return;
    }

    const t1 = setTimeout(() => {
      if (!hasInteracted) setSliderPos(18);
    }, 550);
    const t2 = setTimeout(() => {
      if (!hasInteracted) setSliderPos(50);
    }, 1850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [beforeAfter, mode, hasInteracted]);

  // Video playback controller when switched to video mode
  useEffect(() => {
    if (mode !== 'video') return;
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const tryAutoplay = async () => {
      try {
        await video.play();
        setIsPlaying(true);
        setHasStarted(true);
      } catch {
        setIsPlaying(false);
      }
    };

    tryAutoplay();
  }, [mp4, mode]);

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = compareContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setHasInteracted(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
        })
        .catch(() => {});
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const setPreset = (value: number) => {
    setHasInteracted(true);
    setSliderPos(value);
  };

  const afterImg = beforeAfter?.afterImage || poster;
  const beforeImg = beforeAfter?.beforeImage || poster;

  return (
    <div className="relative rounded-[24px] overflow-hidden border border-white/[0.12] bg-[#141414]/95 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.65)] p-2.5 sm:p-3 select-none">
      {/* Top Studio Header Bar */}
      <div className="flex items-center justify-between gap-2 px-2.5 py-2 text-white/85 text-[11px] font-mono border-b border-white/[0.09] mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#C8FF32] shrink-0" />
          <span className="font-bold text-white tracking-wide truncate">LEADEDGE GROWTH LAB</span>
        </div>

        {/* Mode Switcher: Before/After Filter vs HD Film */}
        <div className="flex items-center gap-1 bg-[#0B0B0B] border border-white/[0.08] rounded-full p-0.5 shrink-0">
          {beforeAfter && (
            <button
              type="button"
              onClick={() => setMode('compare')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-grotesk font-bold uppercase tracking-wider transition-all ${
                mode === 'compare'
                  ? 'bg-[#C8FF32] text-[#050505]'
                  : 'text-[#A1A1A1] hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Before / After</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMode('video')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-grotesk font-bold uppercase tracking-wider transition-all ${
              mode === 'video'
                ? 'bg-[#C8FF32] text-[#050505]'
                : 'text-[#A1A1A1] hover:text-white'
            }`}
          >
            <Film className="w-3 h-3" />
            <span>HD Film</span>
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE BEFORE / AFTER FILTER */}
      {mode === 'compare' && beforeAfter ? (
        <div className="flex flex-col gap-2.5">
          <div
            ref={compareContainerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="slider"
            tabIndex={0}
            aria-label={`Before and After LeadEdge comparison for ${title}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                setHasInteracted(true);
                setSliderPos((p) => Math.max(4, p - 6));
              } else if (e.key === 'ArrowRight') {
                setHasInteracted(true);
                setSliderPos((p) => Math.min(96, p + 6));
              }
            }}
            className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#0B0B0B] cursor-ew-resize touch-none group"
          >
            {/* LAYER 1 (Right / Underneath): AFTER LEADEDGE GROWTH DASHBOARD */}
            <div className="absolute inset-0 bg-[#090C0A] p-3.5 sm:p-4 flex flex-col justify-between pointer-events-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(200,255,50,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,255,50,0.08) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-[#9CA3AF]">
                  {spec.channelLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C8FF32] text-[#050505] font-grotesk font-extrabold text-[10px] uppercase tracking-[0.14em] shadow-lg">
                  <TrendingUp className="w-3 h-3" />
                  <span>After LeadEdge</span>
                </span>
              </div>

              {/* Center Rising Growth Curve + KPIs */}
              <div className="relative z-10 my-auto space-y-2.5">
                <div className="rounded-xl bg-[#111713]/95 border border-[#C8FF32]/25 p-2.5">
                  <svg viewBox="0 0 320 90" className="w-full h-16 sm:h-20 overflow-visible" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="afterGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C8FF32" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#C8FF32" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 76 C 48 72, 86 64, 128 52 C 172 40, 224 22, 314 8 L 314 88 L 4 88 Z"
                      fill="url(#afterGrowthGrad)"
                    />
                    <path
                      d="M4 76 C 48 72, 86 64, 128 52 C 172 40, 224 22, 314 8"
                      stroke="#C8FF32"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle cx="128" cy="52" r="3.5" fill="#C8FF32" />
                    <circle cx="224" cy="24" r="3.5" fill="#C8FF32" />
                    <circle cx="314" cy="8" r="4.5" fill="#C8FF32" />
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {spec.afterKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg bg-[#111713] border border-[#C8FF32]/20 px-2.5 py-2"
                    >
                      <span className="block text-[9px] font-mono text-[#9CA3AF] truncate">
                        {kpi.label}
                      </span>
                      <span className="block font-display font-bold text-sm sm:text-base text-[#C8FF32] leading-tight mt-0.5">
                        {kpi.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Summary Strip */}
              <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
                <span className="text-[11px] font-display font-bold text-white truncate">
                  {beforeAfter.afterHeadline}
                </span>
                <div className="flex items-center gap-1 text-[9.5px] font-mono font-semibold text-[#C8FF32] shrink-0">
                  {beforeAfter.afterPoints.slice(0, 2).map((pt, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded bg-[#C8FF32]/15 whitespace-nowrap">
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* LAYER 2 (Left Clipped): BEFORE WORKING WITH US DASHBOARD */}
            <div
              className={`absolute inset-0 overflow-hidden bg-[#120A0C] p-3.5 sm:p-4 flex flex-col justify-between pointer-events-none ${
                isDragging ? '' : 'transition-[clip-path] duration-700 ease-out'
              }`}
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(251,113,133,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,113,133,0.08) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#241014] border border-rose-500/50 text-rose-300 font-grotesk font-extrabold text-[10px] uppercase tracking-[0.14em] shadow-lg">
                  <TrendingDown className="w-3 h-3" />
                  <span>Before Us</span>
                </span>
                <span className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-rose-200/60">
                  {spec.channelLabel}
                </span>
              </div>

              {/* Center Declining / Flat Curve + KPIs */}
              <div className="relative z-10 my-auto space-y-2.5">
                <div className="rounded-xl bg-[#1A0E11]/95 border border-rose-500/25 p-2.5">
                  <svg viewBox="0 0 320 90" className="w-full h-16 sm:h-20 overflow-visible" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="beforeDropGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FB7185" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 32 C 58 36, 110 46, 168 58 C 224 68, 270 72, 314 78 L 314 88 L 4 88 Z"
                      fill="url(#beforeDropGrad)"
                    />
                    <path
                      d="M4 32 C 58 36, 110 46, 168 58 C 224 68, 270 72, 314 78"
                      stroke="#FB7185"
                      strokeWidth="2.4"
                      strokeDasharray="5 4"
                      strokeLinecap="round"
                    />
                    <circle cx="168" cy="58" r="3" fill="#FB7185" />
                    <circle cx="314" cy="78" r="4" fill="#FB7185" />
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {spec.beforeKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg bg-[#1A0E11] border border-rose-500/20 px-2.5 py-2"
                    >
                      <span className="block text-[9px] font-mono text-rose-200/70 truncate">
                        {kpi.label}
                      </span>
                      <span className="block font-display font-bold text-sm sm:text-base text-rose-300 leading-tight mt-0.5">
                        {kpi.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Summary Strip */}
              <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-rose-500/15">
                <span className="text-[11px] font-display font-bold text-rose-100 truncate">
                  {beforeAfter.beforeHeadline}
                </span>
                <div className="flex items-center gap-1 text-[9.5px] font-mono font-semibold text-rose-300 shrink-0">
                  {beforeAfter.beforePoints.slice(0, 2).map((pt, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded bg-rose-500/15 whitespace-nowrap">
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* DRAGGABLE VERTICAL SPLIT HANDLE */}
            <div
              className={`absolute top-0 bottom-0 z-20 pointer-events-none ${
                isDragging ? '' : 'transition-[left] duration-700 ease-out'
              }`}
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-[2px] h-full bg-[#C8FF32] shadow-[0_0_16px_rgba(200,255,50,0.85)] mx-auto" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#C8FF32] text-[#050505] border-2 border-[#050505] shadow-[0_6px_22px_rgba(0,0,0,0.65)] flex items-center justify-center transition-transform group-hover:scale-110">
                <MoveHorizontal className="w-4 h-4 stroke-[2.4]" />
              </div>
            </div>
          </div>

          {/* Preset Quick-Filter Controls & Status */}
          <div className="flex items-center justify-between gap-2 px-1 pt-0.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreset(90)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-grotesk font-bold uppercase tracking-wider transition-all border ${
                  sliderPos >= 75
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                    : 'bg-[#1D1D1F] border-white/[0.08] text-[#A1A1A1] hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setPreset(50)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-grotesk font-bold uppercase tracking-wider transition-all border ${
                  sliderPos > 25 && sliderPos < 75
                    ? 'bg-white/15 border-white/30 text-white'
                    : 'bg-[#1D1D1F] border-white/[0.08] text-[#A1A1A1] hover:text-white'
                }`}
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setPreset(10)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-grotesk font-bold uppercase tracking-wider transition-all border ${
                  sliderPos <= 25
                    ? 'bg-[#C8FF32]/20 border-[#C8FF32]/60 text-[#C8FF32]'
                    : 'bg-[#1D1D1F] border-white/[0.08] text-[#A1A1A1] hover:text-white'
                }`}
              >
                After Us
              </button>
            </div>
            <span className="text-[10px] font-mono text-[#777777] hidden sm:inline">
              Drag handle to compare
            </span>
          </div>
        </div>
      ) : (
        /* MODE 2: HD SHOWCASE VIDEO */
        <div
          className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#0c0c0d] cursor-pointer"
          style={{ transform: 'translateZ(0)', isolation: 'isolate' }}
          onClick={togglePlay}
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? 'Pause production preview' : 'Play production preview'}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              togglePlay();
            }
          }}
        >
          <Image
            src={afterImg}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover object-center pointer-events-none"
          />

          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster={poster}
            onPlaying={() => {
              setIsPlaying(true);
              setHasStarted(true);
            }}
            onError={() => setIsPlaying(false)}
            style={{
              transform: 'translate3d(0, 0, 0)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
              isPlaying || hasStarted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {webm && <source src={webm} type="video/webm" />}
            <source src={mp4} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

          <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white text-xs font-mono font-semibold border border-white/20 transition-all active:scale-95 shadow-lg"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-[#C8FF32]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-[#C8FF32] fill-[#C8FF32]" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="p-1.5 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white text-xs border border-white/20 transition-all active:scale-95 shadow-lg"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-white/70" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#C8FF32]" />
              )}
            </button>
          </div>

          <div className="absolute bottom-3 inset-x-3 sm:inset-x-4 flex items-center justify-between text-white text-xs font-mono drop-shadow pointer-events-none">
            <span className="truncate pr-2 font-medium text-white/95">{tagline}</span>
            <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-[#050505]/80 backdrop-blur-md border border-[#C8FF32]/30 text-[#C8FF32] font-bold">
              1080P HD
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
