'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Instagram,
  Linkedin,
  Youtube,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import { LeadEdgeLogo } from '@/components/brand/LeadEdgeLogo';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';
import { ServicesTrialFooterForm } from '@/components/services/ServicesTrialFooterForm';
import { siteConfig } from '@/data/site';

function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SERVICES_LINKS = [
  { label: 'Search Engine Optimization (SEO)', href: '/services/seo' },
  { label: 'Paid Advertising & PPC', href: '/services/ppc' },
  { label: 'Social Media Marketing', href: '/services/social-media' },
  { label: 'Web Development & Architecture', href: '/services/web-development' },
  { label: 'Video & Photo Production', href: '/services/video-photo' },
];

const COMPANY_LINKS = [
  { label: 'Case Studies & Results', href: '/how-it-works' },
  { label: 'About LeadEdge', href: '/about' },
  { label: 'Growth Strategies', href: '/marketing' },
  { label: 'Insights & Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  const pathname = usePathname() || '';
  const isServicesPage = pathname.startsWith('/services');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#FFFFFF] text-[#0B0B0B] select-none relative overflow-hidden font-sans">
      {/* =========================================================================
          ORGANIC LIQUID WAVE TRANSITION BAND (Dark Architectural Grid -> White Canvas)
          ========================================================================= */}
      <div className="relative w-full bg-[#0B0B0B] pt-14 sm:pt-20 overflow-hidden">
        {/* Sweeping Organic Bezier Wave Mask */}
        <div className="relative w-full leading-none">
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className="w-full h-[90px] sm:h-[130px] lg:h-[155px] block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveRimLime" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
                <stop offset="48%" stopColor="#C8FF32" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* White solid wave fill rising seamlessly into the white footer canvas */}
            <path
              d="M0,42 C210,12 370,118 640,114 C845,111 940,56 1135,66 C1285,73 1370,40 1440,86 L1440,152 L0,152 Z"
              fill="#FFFFFF"
            />
            {/* Delicate electric-lime crest highlight */}
            <path
              d="M0,42 C210,12 370,118 640,114 C845,111 940,56 1135,66 C1285,73 1370,40 1440,86"
              fill="none"
              stroke="url(#waveRimLime)"
              strokeWidth="2"
            />
          </svg>

          {/* Subtle Left Metallic Swirl Accent & Centered Obsidian Scroll Emblem */}
          <div className="absolute inset-x-0 bottom-1 sm:bottom-2 z-20 max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-center pointer-events-none">
            <svg
              viewBox="0 0 48 48"
              className="hidden sm:block absolute left-[18%] -top-1 w-9 h-9 opacity-85"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="18" fill="url(#metalOrbGrad)" />
              <path
                d="M12 22 C16 14, 30 14, 36 24 C30 32, 18 32, 12 22 Z"
                fill="#0B0B0B"
                opacity="0.82"
              />
              <path
                d="M15 26 C20 20, 29 20, 34 26"
                stroke="#C8FF32"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <defs>
                <radialGradient id="metalOrbGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#9CA3AF" />
                  <stop offset="100%" stopColor="#18181B" />
                </radialGradient>
              </defs>
            </svg>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#050505] text-[#C8FF32] border-4 border-white shadow-[0_12px_32px_rgba(0,0,0,0.2)] flex items-center justify-center transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32]"
            >
              <ArrowUp className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          CRISP WHITE MICRO-DOT FOOTER CONTENT
          ========================================================================= */}
      <div className="relative bg-[#FFFFFF] text-[#0B0B0B]">
        <WhiteDotPattern />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-5">
          {isServicesPage ? (
            <ServicesTrialFooterForm pathname={pathname} />
          ) : (
            <>
          {/* Top CTA Strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 mb-12 border-b border-black/10">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
                <span className="text-[11px] font-grotesk uppercase tracking-[0.22em] text-[#52525B] font-bold">
                  READY TO SCALE
                </span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0B0B0B] tracking-tight">
                Built to lead your{' '}
                <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                  market.
                </span>
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B0B0B] hover:bg-[#1A1A1A] text-[#C8FF32] font-sans font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_28px_rgba(0,0,0,0.16)] w-fit group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Brand Identity + 3 Directory Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-black/10">
            {/* Brand Column */}
            <div className="lg:col-span-5 flex flex-col justify-between max-w-md">
              <div>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="mb-5 px-4 py-2.5 rounded-2xl bg-[#0B0B0B] shadow-md text-left transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32]"
                  aria-label="Scroll to top"
                >
                  <LeadEdgeLogo variant="horizontal" size="md" />
                </button>

                <p className="text-sm font-sans text-[#52525B] leading-relaxed mb-6">
                  {siteConfig.description}
                </p>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://linkedin.com/company/lead-edge-marketing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full bg-[#141414] border border-black/15 hover:border-[#C8FF32] text-white hover:text-[#C8FF32] flex items-center justify-center transition-colors shadow-sm"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com/leadedgeagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-[#141414] border border-black/15 hover:border-[#C8FF32] text-white hover:text-[#C8FF32] flex items-center justify-center transition-colors shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/leadedgeagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="w-10 h-10 rounded-full bg-[#141414] border border-black/15 hover:border-[#C8FF32] text-white hover:text-[#C8FF32] flex items-center justify-center transition-colors shadow-sm"
                >
                  <XIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full bg-[#141414] border border-black/15 hover:border-[#C8FF32] text-white hover:text-[#C8FF32] flex items-center justify-center transition-colors shadow-sm"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Directory Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:pl-6">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-grotesk font-bold text-[#0B0B0B] uppercase tracking-wider">
                  Services
                </span>
                <ul className="flex flex-col gap-2.5">
                  {SERVICES_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-sans text-[#52525B] hover:text-[#0B0B0B] font-medium transition-colors duration-200 block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <span className="text-xs font-grotesk font-bold text-[#0B0B0B] uppercase tracking-wider">
                  Agency
                </span>
                <ul className="flex flex-col gap-2.5">
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-sans text-[#52525B] hover:text-[#0B0B0B] font-medium transition-colors duration-200 block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <span className="text-xs font-grotesk font-bold text-[#0B0B0B] uppercase tracking-wider">
                  Contact
                </span>
                <ul className="flex flex-col gap-2.5 text-sm text-[#52525B]">
                  <li>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8FF32] text-[#050505] font-semibold text-xs hover:bg-[#D8FF65] transition-colors"
                    >
                      <span>Book a 15-Min Call</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#0B0B0B] font-medium hover:underline transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                      className="text-[#0B0B0B] font-medium hover:underline transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </li>
                  <li className="text-[#71717A] text-xs leading-relaxed">
                    {siteConfig.contact.address}
                  </li>
                  <li className="text-[#71717A] text-xs">{siteConfig.contact.hours}</li>
                </ul>
              </div>
            </div>
          </div>
            </>
          )}

          {/* Bottom Copyright & Legal */}
          <div className="pt-6 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
            <p>
              © {new Date().getFullYear()} Leadedge Marketers. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/contact" className="hover:text-[#0B0B0B] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-[#0B0B0B] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Balanced Bottom Agency Wordmark in Capital Melty Horror Font (Visible on Every Page) */}
        <div
          aria-hidden="true"
          className="relative z-10 w-full overflow-hidden select-none pointer-events-none flex justify-center px-4 pt-2 pb-4"
        >
          <p
            style={{ fontFamily: 'var(--font-melty), cursive' }}
            className="uppercase tracking-[0.02em] leading-[1.08] whitespace-nowrap text-[clamp(1.45rem,4.9vw,4.35rem)]"
          >
            <span className="bg-gradient-to-b from-[#0B0B0B] via-[#27272A] to-[#71717A]/80 bg-clip-text text-transparent">
              LEADEDGE{' '}
            </span>
            <span className="bg-gradient-to-b from-[#65B800] via-[#8CE000] to-[#C8FF32]/85 bg-clip-text text-transparent">
              MARKETERS
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
