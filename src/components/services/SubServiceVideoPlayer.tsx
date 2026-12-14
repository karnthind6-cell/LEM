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

interface TableRowSpec {
  name: string;
  beforeVal: string;
  afterVal: string;
}

interface DashboardSpec {
  appUrl: string;
  chartTitle: string;
  beforeKpis: { label: string; value: string; delta: string }[];
  afterKpis: { label: string; value: string; delta: string }[];
  rows: TableRowSpec[];
}

function getDashboardSpec(title: string): DashboardSpec {
  const t = title.toLowerCase();
  if (t.includes('seo') || t.includes('search') || t.includes('local') || t.includes('link')) {
    return {
      appUrl: 'search.google.com/search-console',
      chartTitle: 'Organic Clicks (Last 30 Days)',
      beforeKpis: [
        { label: 'Organic Clicks', value: '142', delta: '-12%' },
        { label: 'Avg. Position', value: '18.4', delta: 'Page 2' },
        { label: 'Map Calls', value: '6', delta: 'Low' },
      ],
      afterKpis: [
        { label: 'Organic Clicks', value: '4,280', delta: '+318%' },
        { label: 'Avg. Position', value: '2.1', delta: 'Top 3' },
        { label: 'Map Calls', value: '68', delta: '+410%' },
      ],
      rows: [
        { name: 'Primary Service Keyword', beforeVal: '#19', afterVal: '#1' },
        { name: 'Google Business Profile', beforeVal: '6 calls', afterVal: '68 calls' },
        { name: 'Core Landing Pages', beforeVal: '142 clicks', afterVal: '2,840 clicks' },
      ],
    };
  }
  if (t.includes('ad') || t.includes('ppc') || t.includes('pixel') || t.includes('budget') || t.includes('creative')) {
    return {
      appUrl: 'ads.google.com / meta-ads-manager',
      chartTitle: 'Conversions & ROAS (Last 30 Days)',
      beforeKpis: [
        { label: 'Link CTR', value: '0.52%', delta: '-28%' },
        { label: 'Cost / Lead', value: '$54.20', delta: '+41%' },
        { label: 'Blended ROAS', value: '1.2x', delta: 'Flat' },
      ],
      afterKpis: [
        { label: 'Link CTR', value: '3.42%', delta: '+240%' },
        { label: 'Cost / Lead', value: '$23.80', delta: '-56%' },
        { label: 'Blended ROAS', value: '3.8x', delta: '+216%' },
      ],
      rows: [
        { name: 'Search — High Intent', beforeVal: '$58 CPA', afterVal: '$22 CPA' },
        { name: 'Meta — Video Creative', beforeVal: '0.5% CTR', afterVal: '3.6% CTR' },
        { name: 'Retargeting Funnel', beforeVal: '1.1x ROAS', afterVal: '4.2x ROAS' },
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
      appUrl: 'business.instagram.com/insights',
      chartTitle: 'Accounts Reached (Last 30 Days)',
      beforeKpis: [
        { label: 'Accounts Reached', value: '1,420', delta: '-19%' },
        { label: 'Profile Visits', value: '64', delta: 'Low' },
        { label: 'DM Inquiries', value: '3', delta: '48h avg' },
      ],
      afterKpis: [
        { label: 'Accounts Reached', value: '46,800', delta: '+340%' },
        { label: 'Profile Visits', value: '1,940', delta: '+290%' },
        { label: 'DM Inquiries', value: '52', delta: '< 15m' },
      ],
      rows: [
        { name: 'Short-Form Reels', beforeVal: '380 views', afterVal: '18.4K views' },
        { name: 'Educational Carousels', beforeVal: '11 saves', afterVal: '340 saves' },
        { name: 'Inbox & DM Leads', beforeVal: '3 leads', afterVal: '52 leads' },
      ],
    };
  }
  if (t.includes('email') || t.includes('flow') || t.includes('template') || t.includes('list')) {
    return {
      appUrl: 'app.klaviyo.com/analytics',
      chartTitle: 'Attributed Email Revenue (30 Days)',
      beforeKpis: [
        { label: 'Open Rate', value: '9.2%', delta: 'Spam risk' },
        { label: 'Click Rate', value: '0.4%', delta: '-45%' },
        { label: 'Flow Revenue', value: '0%', delta: 'No flows' },
      ],
      afterKpis: [
        { label: 'Open Rate', value: '44.6%', delta: '+384%' },
        { label: 'Click Rate', value: '4.8%', delta: '+420%' },
        { label: 'Flow Revenue', value: '32%', delta: 'Autopilot' },
      ],
      rows: [
        { name: 'Welcome & Nurture Flow', beforeVal: '10% open', afterVal: '49% open' },
        { name: 'Abandoned Cart Recovery', beforeVal: '0% saved', afterVal: '24% saved' },
        { name: 'Weekly Campaigns', beforeVal: '0.4% CTR', afterVal: '4.8% CTR' },
      ],
    };
  }
  return {
    appUrl: 'pagespeed.web.dev / analytics',
    chartTitle: 'Core Web Vitals & Conversions',
    beforeKpis: [
      { label: 'Mobile Load', value: '4.4s', delta: 'Slow' },
      { label: 'Performance', value: '52/100', delta: 'Poor' },
      { label: 'Booking Conv.', value: '1.1%', delta: 'High drop' },
    ],
    afterKpis: [
      { label: 'Mobile Load', value: '0.4s', delta: 'Fast' },
      { label: 'Performance', value: '99/100', delta: 'Optimal' },
      { label: 'Booking Conv.', value: '4.6%', delta: '+318%' },
    ],
    rows: [
      { name: 'Mobile Speed (LCP)', beforeVal: '4.4 sec', afterVal: '0.4 sec' },
      { name: 'Lead / Quote Form', beforeVal: '1.1% conv', afterVal: '4.6% conv' },
      { name: 'Bounce Rate', beforeVal: '68%', afterVal: '27%' },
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
            {/* LAYER 1 (Right / Underneath): REAL AFTER LEADEDGE ANALYTICS SCREEN */}
            <div className="absolute inset-0 z-0 bg-[#FFFFFF] text-[#0F172A] flex flex-col justify-between pointer-events-none">
              {/* Browser Window Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#F1F5F9] border-b border-[#E2E8F0]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="ml-1.5 text-[9.5px] font-mono text-[#475569] truncate">
                    {spec.appUrl}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#15803D] text-white font-sans font-semibold text-[9.5px] shrink-0">
                  <TrendingUp className="w-2.5 h-2.5" />
                  <span>After LeadEdge</span>
                </span>
              </div>

              {/* Screen Body */}
              <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                {/* 3 KPI Tiles */}
                <div className="grid grid-cols-3 gap-2">
                  {spec.afterKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1.5"
                    >
                      <span className="block text-[8.5px] font-sans text-[#64748B] truncate">
                        {kpi.label}
                      </span>
                      <div className="flex items-baseline justify-between gap-1 mt-0.5">
                        <span className="font-display font-bold text-xs sm:text-sm text-[#0F172A]">
                          {kpi.value}
                        </span>
                        <span className="text-[8px] font-mono font-semibold text-[#15803D]">
                          {kpi.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Realistic Bar + Line Chart */}
                <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-2">
                  <div className="flex items-center justify-between text-[8.5px] font-sans text-[#64748B] mb-1">
                    <span className="font-semibold text-[#334155]">{spec.chartTitle}</span>
                    <span>Wk 1 – Wk 4</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-11 sm:h-12 pt-1 border-b border-[#E2E8F0]">
                    {[28, 36, 44, 52, 63, 74, 86, 98].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-[#16A34A]/85"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Data Table */}
                <div className="rounded-lg border border-[#E2E8F0] overflow-hidden text-[9px] font-sans">
                  {spec.rows.map((row, idx) => (
                    <div
                      key={row.name}
                      className={`flex items-center justify-between px-2.5 py-1 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                      }`}
                    >
                      <span className="text-[#334155] font-medium truncate pr-2">{row.name}</span>
                      <span className="font-mono font-semibold text-[#15803D] shrink-0">
                        {row.afterVal}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LAYER 2 (Left Clipped): REAL BEFORE ANALYTICS SCREEN */}
            <div
              className={`absolute inset-0 z-10 overflow-hidden bg-[#F8F7F7] text-[#334155] flex flex-col justify-between pointer-events-none ${
                isDragging ? '' : 'transition-[clip-path] duration-700 ease-out'
              }`}
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              {/* Browser Window Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#EFECEC] border-b border-[#E2DADA]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#BE123C] text-white font-sans font-semibold text-[9.5px] shrink-0">
                    <TrendingDown className="w-2.5 h-2.5" />
                    <span>Before Us</span>
                  </span>
                  <span className="text-[9.5px] font-mono text-[#64748B] truncate">
                    {spec.appUrl}
                  </span>
                </div>
              </div>

              {/* Screen Body */}
              <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                {/* 3 KPI Tiles */}
                <div className="grid grid-cols-3 gap-2">
                  {spec.beforeKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg bg-white border border-[#E5DFDF] px-2 py-1.5"
                    >
                      <span className="block text-[8.5px] font-sans text-[#64748B] truncate">
                        {kpi.label}
                      </span>
                      <div className="flex items-baseline justify-between gap-1 mt-0.5">
                        <span className="font-display font-bold text-xs sm:text-sm text-[#1E293B]">
                          {kpi.value}
                        </span>
                        <span className="text-[8px] font-mono font-semibold text-[#BE123C]">
                          {kpi.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Flat/Declining Bar Chart */}
                <div className="rounded-lg bg-white border border-[#E5DFDF] px-2.5 py-2">
                  <div className="flex items-center justify-between text-[8.5px] font-sans text-[#64748B] mb-1">
                    <span className="font-semibold text-[#475569]">{spec.chartTitle}</span>
                    <span>Baseline</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-11 sm:h-12 pt-1 border-b border-[#E2E8F0]">
                    {[30, 26, 24, 20, 22, 18, 15, 14].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-[#CBD5E1]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Data Table */}
                <div className="rounded-lg border border-[#E5DFDF] overflow-hidden text-[9px] font-sans">
                  {spec.rows.map((row, idx) => (
                    <div
                      key={row.name}
                      className={`flex items-center justify-between px-2.5 py-1 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F8]'
                      }`}
                    >
                      <span className="text-[#475569] font-medium truncate pr-2">{row.name}</span>
                      <span className="font-mono font-semibold text-[#BE123C] shrink-0">
                        {row.beforeVal}
                      </span>
                    </div>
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
