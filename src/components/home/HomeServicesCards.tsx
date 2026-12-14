'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  Code2,
  Layers,
  Palette,
  Search,
  Share2,
  Target,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  href: string;
  imageSrc: string;
  imageAlt: string;
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    title: 'Search Engine Optimization',
    description:
      'Build long-term visibility and attract customers actively searching for your products and services.',
    deliverables: [
      'Technical SEO',
      'On-page and off-page SEO',
      'Local SEO',
      'Keyword research',
      'E-commerce SEO',
    ],
    href: '/services/seo',
    imageSrc: '/images/services/home/seo.jpg',
    imageAlt: 'Clean organic search visibility and local SEO architecture',
    icon: <Search className="w-4 h-4 text-[#C8FF32]" />,
  },
  {
    id: 'performance-marketing',
    index: '02',
    title: 'Performance Marketing',
    description:
      'Reach the right audience through targeted advertising and data-informed campaigns.',
    deliverables: [
      'Google Ads',
      'Meta Ads',
      'Campaign strategy',
      'Audience targeting',
      'Conversion tracking',
    ],
    href: '/services/ppc',
    imageSrc: '/images/services/home/performance.jpg',
    imageAlt: 'Clean performance marketing and conversion attribution display',
    icon: <Target className="w-4 h-4 text-[#C8FF32]" />,
  },
  {
    id: 'social-media',
    index: '03',
    title: 'Social Media Marketing',
    description:
      'Build a consistent brand presence and meaningful relationships with your audience.',
    deliverables: [
      'Social media management',
      'Content calendars',
      'Creative design',
      'Reels and short-form content',
      'Community management',
    ],
    href: '/services/social-media',
    imageSrc: '/images/services/home/social.jpg',
    imageAlt: 'Editorial social media calendar and short-form video craft',
    icon: <Share2 className="w-4 h-4 text-[#C8FF32]" />,
  },
  {
    id: 'web-development',
    index: '04',
    title: 'Website Design & Development',
    description:
      'Create professional digital experiences that communicate your value and encourage action.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Website redesign',
      'Conversion optimization',
    ],
    href: '/services/web-development',
    imageSrc: '/images/services/home/web.jpg',
    imageAlt: 'Clean responsive website design and digital presentation',
    icon: <Code2 className="w-4 h-4 text-[#C8FF32]" />,
  },
  {
    id: 'branding-creative',
    index: '05',
    title: 'Branding & Creative Solutions',
    description:
      'Give your business a distinctive identity and consistent visual communication.',
    deliverables: [
      'Brand identity',
      'Graphic design',
      'Marketing creatives',
      'Video editing',
      'Content development',
    ],
    href: '/services/social-media/content-planning-platform-adaptation',
    imageSrc: '/images/services/home/branding.jpg',
    imageAlt: 'Editorial brand identity and visual system showcase',
    icon: <Palette className="w-4 h-4 text-[#C8FF32]" />,
  },
  {
    id: 'growth-automation',
    index: '06',
    title: 'Growth & Marketing Automation',
    description:
      'Make your marketing more organized, measurable and efficient.',
    deliverables: [
      'Email marketing',
      'CRM setup',
      'Lead management',
      'Marketing automation',
      'Performance reporting',
    ],
    href: '/services/email-marketing',
    imageSrc: '/images/services/home/automation.jpg',
    imageAlt: 'Clean email marketing and CRM automation workflow',
    icon: <Layers className="w-4 h-4 text-[#C8FF32]" />,
  },
];

export function HomeServicesCards() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#FFFFFF] text-[#0B0B0B] border-t border-black/[0.08] overflow-hidden">
      {/* Subtle White-Canvas Architectural Micro-Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(11, 11, 11, 0.1) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
              <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
                OUR SERVICES
              </span>
            </div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#0B0B0B] leading-[1.1] text-[clamp(1.75rem,3.1vw,2.75rem)]">
              Everything your brand needs to{' '}
              <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                move forward.
              </span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-[15px] text-[#52525B] max-w-md lg:text-right leading-relaxed">
            We combine strategic thinking, creative execution and digital expertise to help businesses build visibility, attract the right audience and turn opportunities into growth.
          </p>
        </div>

        {/* 6 Editorial Service Cards (Clean 2x3 Grid with Editorial Visuals) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group rounded-[22px] bg-[#0B0B0B] text-white border border-black/15 hover:border-[#C8FF32]/50 transition-colors duration-200 flex flex-col justify-between overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.08)]"
            >
              {/* Clean Editorial Visual Header */}
              <div className="relative h-44 w-full bg-[#141414] overflow-hidden border-b border-white/[0.08]">
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  loading="eager"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/25 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0B0B0B]/80 backdrop-blur-sm border border-white/10 text-[11px] font-mono font-semibold text-[#C8FF32]">
                    {service.icon}
                    <span>{service.index}</span>
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#0B0B0B]/80 backdrop-blur-sm border border-white/15 text-white group-hover:bg-[#C8FF32] group-hover:text-[#050505] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#C8FF32] transition-colors tracking-tight mb-2">
                    {service.index}. {service.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13.5px] text-[#A1A1A1] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-white/[0.08]">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#E4E4E7]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#C8FF32] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>

        {/* Our Approach Callout */}
        <div className="mt-10 sm:mt-12 rounded-2xl bg-[#F5F5F4] border border-black/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="px-3 py-1 rounded-full bg-[#0B0B0B] text-[#C8FF32] font-grotesk font-bold text-[11px] uppercase tracking-[0.14em] shrink-0">
              Our approach
            </span>
            <p className="font-sans text-sm sm:text-[15px] text-[#27272A] leading-relaxed">
              Every engagement begins with understanding your business. We recommend only the services that support your objectives.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold text-[#0B0B0B] hover:text-[#3F6212] transition-colors shrink-0"
          >
            <span>Discuss your goals</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
