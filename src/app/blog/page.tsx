import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { VideoHero } from '@/components/shared/VideoHero';
import { BlogListingView } from '@/components/blog/BlogListingView';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Perspective & Publications — LeadEdge Marketing Agency',
  description:
    'Technical breakdowns, algorithmic shifts, and creative frameworks distilled from active deployments.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogPage() {
  return (
    <main className="overflow-hidden bg-[#0B0B0B] text-white select-none">
      <VideoHero
        posterSrc="/images/blog/blog-hero-real.jpg"
        posterAlt="LeadEdge perspective and publications editorial workspace"
        heightClass="min-h-[55svh] sm:min-h-[65svh]"
        overlayClass="bg-[#050505]/75"
        staticOnly={true}
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717]/90 backdrop-blur-md border border-[#C8FF32]/25 text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C8FF32]" />
            <span>Perspective &amp; Field Notes</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-[0.98] mb-6">
            Field notes on modern digital{' '}
            <span className="text-[#C8FF32]">growth.</span>
          </h1>

          <p className="text-base sm:text-lg font-sans text-[#A1A1A1] max-w-xl leading-relaxed">
            Technical breakdowns, algorithmic shifts, and creative frameworks distilled from active deployments.
          </p>
        </div>
      </VideoHero>

      <Suspense
        fallback={
          <div className="py-24 text-center font-mono text-xs text-[#777777]">
            Loading publications...
          </div>
        }
      >
        <BlogListingView />
      </Suspense>
    </main>
  );
}
