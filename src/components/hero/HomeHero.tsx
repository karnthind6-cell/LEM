'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MetallicEnvironment } from './MetallicEnvironment';

export function HomeHero() {
  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-between bg-[#050505] text-white overflow-hidden pt-28 sm:pt-36 pb-10 sm:pb-12 select-none">
      {/* Architectural Black Metallic Curved Environment */}
      <MetallicEnvironment />

      {/* Main Split Editorial Stage */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* =========================================================
              LEFT COLUMN: Strategy Eyebrow, Display Heading & CTAs
              ========================================================= */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            {/* Eyebrow Descriptor */}
            <div className="inline-flex items-center gap-2.5 mb-6 sm:mb-7">
              <span className="w-2 h-2 bg-[#C8FF32]" aria-hidden="true" />
              <span className="font-grotesk text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#A1A1A1]">
                DIGITAL MARKETING &amp; WEB AGENCY
              </span>
            </div>

            {/* Primary Editorial Heading */}
            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.04] mb-6 text-[clamp(2.65rem,4.9vw,4.75rem)]">
              <span className="block text-white sm:whitespace-nowrap">Thoughtful Marketing</span>
              <span className="block text-white sm:whitespace-nowrap">
                for Modern <span className="text-[#C8FF32]">Brands.</span>
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-[#A1A1A1] font-sans font-normal leading-relaxed max-w-xl mb-9">
              We build your website, rank you higher on Google, run profitable ads, and manage your social media—all in one place.
            </p>

            {/* Primary & Secondary Calls to Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm sm:text-[15px] tracking-tight transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(200,255,50,0.12)] hover:shadow-[0_8px_28px_rgba(200,255,50,0.22)] group"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-transparent hover:bg-white/[0.04] text-white border border-white/15 hover:border-[#C8FF32] font-sans font-medium text-sm sm:text-[15px] tracking-tight transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: Two Overlapping Tilted Editorial Cards
              ========================================================= */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end pt-2 lg:pt-0">
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[1.18/1] flex items-center justify-center">
              {/* Sharp Geometric Electric-Lime Blade Accent */}
              <svg
                viewBox="0 0 64 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden sm:block absolute -left-7 lg:-left-9 top-[28%] z-20 w-9 h-11 text-[#C8FF32] pointer-events-none"
                aria-hidden="true"
              >
                <path d="M8 62L33 32L56 8L37 37L8 62Z" fill="currentColor" />
              </svg>

              {/* Back Card (Top-Right, Tilted Clockwise) */}
              <div className="group absolute -top-2 sm:-top-3 right-0 sm:right-2 w-[54%] aspect-[4/3] rounded-[20px] rotate-[6deg] hover:rotate-[3deg] hover:scale-[1.03] transition-all duration-300 ease-editorial border border-white/15 bg-[#171717] shadow-[0_20px_60px_rgba(0,0,0,0.55)] overflow-hidden z-0">
                <Image
                  src="/images/hero/hero-work-back.jpg"
                  alt="LeadEdge Creative Studio Interior"
                  fill
                  sizes="(max-width: 768px) 50vw, 280px"
                  className="object-cover object-center grayscale-[12%] contrast-105 transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/[0.04] pointer-events-none" />
              </div>

              {/* Front Card (Main, Tilted Counter-Clockwise) */}
              <div className="group relative z-10 w-[80%] sm:w-[78%] aspect-[4/3] -ml-6 sm:-ml-8 mt-14 sm:mt-18 rounded-[22px] -rotate-[4deg] hover:-rotate-[2deg] hover:scale-[1.02] transition-all duration-300 ease-editorial border border-white/20 hover:border-[#C8FF32]/50 bg-[#171717] shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden">
                <Image
                  src="/images/hero/hero-work-main.jpg"
                  alt="LeadEdge Web Engineering and Digital Marketing Workspace"
                  fill
                  sizes="(max-width: 768px) 80vw, 400px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/[0.04] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Performance Metrics Ribbon */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 border-t border-white/[0.09] pt-6 sm:pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left sm:text-center">
          <div className="flex flex-col sm:items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              94.8%
            </span>
            <span className="text-xs sm:text-sm text-[#777777] font-sans mt-0.5">
              Client Retention Rate
            </span>
          </div>
          <div className="flex flex-col sm:items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#C8FF32] tracking-tight">
              $42M+
            </span>
            <span className="text-xs sm:text-sm text-[#777777] font-sans mt-0.5">
              Tracked Client Revenue
            </span>
          </div>
          <div className="flex flex-col sm:items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              3.8x
            </span>
            <span className="text-xs sm:text-sm text-[#777777] font-sans mt-0.5">
              Avg Blended ROAS
            </span>
          </div>
          <div className="flex flex-col sm:items-center">
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#C8FF32] tracking-tight">
              Top 3%
            </span>
            <span className="text-xs sm:text-sm text-[#777777] font-sans mt-0.5">
              Google Premier Partner
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
