'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts, blogCategories, BlogCategory } from '@/data/posts';
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';

const blogCovers: Record<string, string> = {
  'modern-organic-search-architecture': '/images/blog/blog-seo.jpg',
  'meta-creative-diversity-strategy': '/images/blog/blog-ads.jpg',
  'editorial-social-brand-equity': '/images/services/home/social.jpg',
  'engineering-performance-first-web-experiences': '/images/services/home/web.jpg',
  SEO: '/images/blog/blog-seo.jpg',
  Ads: '/images/blog/blog-ads.jpg',
  Social: '/images/services/home/social.jpg',
  Web: '/images/services/home/web.jpg',
  Email: '/images/services/home/automation.jpg',
};

const shortPostData: Record<string, { title: string; excerpt: string }> = {
  'modern-organic-search-architecture': {
    title: 'Organic Search Architecture',
    excerpt: 'Topical entity authority and technical crawlers engineered for sustained commercial discovery.',
  },
  'meta-creative-diversity-strategy': {
    title: 'Creative Diversity Strategy',
    excerpt: 'Algorithmic auction scaling through structured hook variance and server-side conversion telemetry.',
  },
  'editorial-social-brand-equity': {
    title: 'Editorial Social Equity',
    excerpt: 'Brand storytelling that converts passive followers into active advocates without trend chasing.',
  },
  'engineering-performance-first-web-experiences': {
    title: 'Performance First Web',
    excerpt: 'Sub-second digital flagships engineered with Next.js for flawless conversion rates.',
  },
};

export function BlogListingView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = (searchParams.get('category') || 'All') as BlogCategory;

  const handleCategoryChange = (category: BlogCategory) => {
    if (category === 'All') {
      router.push('/blog', { scroll: false });
    } else {
      router.push(`/blog?category=${category}`, { scroll: false });
    }
  };

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') {
      return blogPosts;
    }
    return blogPosts.filter(
      (post) => post.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  const featuredPost = blogPosts[0];

  return (
    <section className="relative bg-[#FFFFFF] text-[#0B0B0B] border-b border-black/[0.08] overflow-hidden select-none">
      <WhiteDotPattern />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20">
        {/* 1. Featured Article Hero */}
        <div className="mb-16">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group block rounded-[24px] overflow-hidden border border-black/15 bg-[#141414] shadow-[0_20px_50px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF32]/60"
          >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/10] min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#0B0B0B]">
              <Image
                src="/images/blog/featured-real.jpg"
                alt="Featured Editorial Analysis"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 750px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md text-xs font-grotesk uppercase tracking-widest text-[#C8FF32] font-semibold border border-[#C8FF32]/30">
                  <Sparkles className="w-3 h-3 text-[#C8FF32]" />
                  <span>Featured Analysis</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/[0.09] bg-[#171717]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#777777] uppercase tracking-wider mb-4">
                  <span className="text-[#C8FF32] font-bold">{featuredPost.category}</span>
                  <span>·</span>
                  <span>{featuredPost.author}</span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-tight mb-4 group-hover:text-[#C8FF32] transition-colors">
                  {shortPostData[featuredPost.slug]?.title || featuredPost.title}
                </h2>

                <p className="text-sm sm:text-base font-sans text-[#A1A1A1] leading-relaxed mb-6">
                  {shortPostData[featuredPost.slug]?.excerpt || featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs font-grotesk uppercase tracking-widest text-white font-semibold flex items-center gap-2 group-hover:text-[#C8FF32] transition-colors">
                  <span>Read Analysis</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#242424] border border-white/[0.08] text-[#A1A1A1]">
                  {featuredPost.date}
                </span>
              </div>
            </div>
          </div>
        </Link>
        </div>

      {/* 2. Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-black/10">
        <span className="text-xs font-grotesk tracking-widest uppercase text-[#52525B] mr-2 font-bold">
          Topic Filter:
        </span>
        {blogCategories.map((category) => {
          const isSelected = activeCategory.toLowerCase() === category.toLowerCase();

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] border ${
                isSelected
                  ? 'bg-[#0B0B0B] text-[#C8FF32] border-[#0B0B0B]'
                  : 'bg-[#F4F4F5] text-[#52525B] hover:text-[#0B0B0B] border-black/10'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 3. Three-Column Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-12">
        <AnimatePresence>
          {filteredPosts.map((post) => {
            const coverImg = blogCovers[post.slug] || '/images/blog/blog-seo.jpg';
            const shortInfo = shortPostData[post.slug] || {
              title: post.title.split(' ').slice(0, 4).join(' '),
              excerpt: post.excerpt.split(' ').slice(0, 16).join(' '),
            };

            return (
              <motion.div
                layout
                key={post.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="rounded-[20px] bg-[#171717] border border-white/[0.09] p-6 flex flex-col justify-between group h-full text-white shadow-[0_8px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] hover:-translate-y-1 hover:border-[#C8FF32]/40 transition-all duration-300"
                >
                  <div>
                    <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden mb-5 border border-white/[0.08] bg-[#0B0B0B]">
                      <Image
                        src={coverImg}
                        alt={`${shortInfo.title} cover`}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md text-xs font-grotesk font-semibold text-[#C8FF32] tracking-wider uppercase border border-white/10">
                        {post.category}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#777777] uppercase tracking-wider mb-2">
                      <span>{post.author}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-[#C8FF32] transition-colors">
                      {shortInfo.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed">
                      {shortInfo.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                    <span className="text-white font-semibold flex items-center gap-1 group-hover:text-[#C8FF32] transition-colors">
                      Read Piece →
                    </span>
                    <span className="text-xs text-[#777777] font-mono">{post.date}</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      </div>
    </section>
  );
}
