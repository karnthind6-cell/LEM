export interface SubServiceGuidePhase {
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SubServiceBeforeAfter {
  beforeImage: string;
  afterImage: string;
  beforeHeadline: string;
  beforePoints: string[];
  afterHeadline: string;
  afterPoints: string[];
}

export interface SubService {
  slug: string;
  serviceCategory: string; // 'seo' | 'ppc' | 'web-development' | 'social-media' | 'email-marketing'
  serviceCategoryName: string;
  parentHref: string;
  title: string;
  tagline: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroVideo?: {
    mp4: string;
    webm?: string;
    poster: string;
  };
  heroImage: string;
  beforeAfter?: SubServiceBeforeAfter;
  statPill: {
    label: string;
    value: string;
  };
  guideIntroduction: string;
  guidePhases: SubServiceGuidePhase[];
  keyBenefits: {
    title: string;
    description: string;
  }[];
  review: {
    clientName: string;
    clientRole: string;
    company: string;
    quote: string;
    rating: string;
    metric: string;
    image: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SUBSERVICES: SubService[] = [
  // =========================================================================
  // 1. SEARCH ENGINE OPTIMIZATION (SEO) — 4 CORE DISCIPLINES
  // =========================================================================
  {
    slug: 'on-page-seo',
    serviceCategory: 'seo',
    serviceCategoryName: 'Search & SEO',
    parentHref: '/services/seo',
    title: 'On-Page SEO',
    tagline: 'Making Every Page on Your Website Clear, Helpful, and Easy to Find',
    badge: 'WHAT IS ON-PAGE SEO?',
    heroHeadline: 'Make Your Website Pages Easy for Customers and Google to Find.',
    heroSubheadline:
      'On-page SEO means improving the headings, words, and layout on your web pages. When someone searches on Google for what you sell, we make sure your pages give a clear answer so more people click and contact you.',
    heroVideo: {
      mp4: '/videos/catalog/seo/video-01.mp4',
      poster: '/videos/catalog/seo/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/seo/video-01-poster.webp',
    statPill: {
      label: 'Average Non-Brand Organic Uplift',
      value: '+184%',
    },
    guideIntroduction:
      'High rankings start on your actual pages. Rather than stuffing random keywords, our On-Page SEO framework creates engaging, logical content architecture that answers search intent, earns user attention, and converts traffic into direct inquiries.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Finding the Right Search Terms',
        description:
          'Discovering the exact commercial and high-intent phrases your prospective customers type into Google when they are actively ready to buy.',
        deliverables: [
          'High-intent buyer query database',
          'Search intent segmentation (Commercial vs Informational)',
          'Competitor keyword conquest mapping',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Clear, Helpful Page Copy & Hierarchy',
        description:
          'Writing and organizing your core service pages and articles so visitors stay engaged, build trust in your expertise, and take action.',
        deliverables: [
          'H1, H2, and H3 semantic content outlines',
          'Service-specific copy optimization',
          'Engaging conversion-focused calls to action',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Better Search Headlines & Click CTR',
        description:
          'Crafting catchy, high-CTR page title tags and meta descriptions that make searchers click your link instead of your competitors in the search results.',
        deliverables: [
          '100% unique title tags and meta descriptions',
          'OpenGraph social share preview tags',
          'SERP snippet click-through optimization',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Easy-to-Read Page Layout & Internal Linking',
        description:
          'Structuring text, scannable bullet points, and internal contextual links so visitors and search engine bots can smoothly navigate your website.',
        deliverables: [
          'Logical site hierarchy and breadcrumb paths',
          'Topic cluster contextual internal link graph',
          'Mobile readability and scanning improvements',
        ],
      },
    ],
    keyBenefits: [
      {
        title: 'Finding the Right Search Terms',
        description: 'Discovering the exact words your customers type into Google when they are ready to buy.',
      },
      {
        title: 'Clear, Helpful Page Copy',
        description: 'Writing and organizing your service pages and blogs so visitors stay engaged and take action.',
      },
      {
        title: 'Better Search Headlines',
        description: 'Crafting catchy page titles and descriptions that make people click your link instead of competitors.',
      },
      {
        title: 'Easy-to-Read Page Layout',
        description: 'Structuring your text and internal links so visitors can smoothly navigate your site.',
      },
    ],
    review: {
      clientName: 'David MacIntyre',
      clientRole: 'Managing Director',
      company: 'Highland Commercial Group',
      quote:
        'Lead Edge reorganized our service pages and search headlines. Within 90 days, our non-brand organic search inquiries doubled without spending extra on ads.',
      rating: '5.0 / 5.0',
      metric: '+184% Organic Inquiries',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      {
        question: 'What is On-Page SEO?',
        answer:
          'On-page SEO refers to optimizing the visible content, page titles, headings, and internal linking structure directly on your website so search engines understand your offers and rank you for relevant queries.',
      },
      {
        question: 'How quickly do on-page optimizations impact rankings?',
        answer:
          'Once Google recrawls your updated pages (typically within 1 to 3 weeks), click-through rates and ranking improvements often begin showing visible traction.',
      },
    ],
  },
  {
    slug: 'off-page-seo',
    serviceCategory: 'seo',
    serviceCategoryName: 'Search & SEO',
    parentHref: '/services/seo',
    title: 'Off-Page SEO',
    tagline: 'Building Your Reputation, Authority, and Brand Visibility Across the Internet',
    badge: 'WHAT IS OFF-PAGE SEO?',
    heroHeadline: 'Build Real Trust Online So Google Ranks You Higher.',
    heroSubheadline:
      'Off-page SEO is about getting trusted websites and directories to mention and link to your business. When Google sees other reputable sites recommending you, it trusts your business more and moves you up in search results.',
    heroVideo: {
      mp4: '/videos/catalog/seo/video-02.mp4',
      poster: '/videos/catalog/seo/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/seo/video-02-poster.webp',
    statPill: {
      label: 'Average Domain Authority Lift',
      value: 'DA 48+ Boost',
    },
    guideIntroduction:
      'Google evaluates authority by seeing who recommends you. Our Off-Page SEO framework earns genuine external endorsements, digital PR features, and community discussions that transfer compounding domain trust to your business.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'High-Quality Backlink Creation',
        description:
          'Earning strong, relevant links from reputable Australian and global websites that signal authentic trust and boost your search rankings.',
        deliverables: [
          'Strict editorial link acquisition roadmap',
          'Zero toxic link penalty guarantees',
          'Contextual in-content placement tracking',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Guest Posting & Editorial Features',
        description:
          'Publishing helpful, expert thought-leadership articles on established industry blogs and publications to reach new audiences and build credibility.',
        deliverables: [
          'High-tier industry publisher outreach',
          'Expert article ideation and editorial drafting',
          'Permanent canonical authority placements',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Strategic Reddit & Community Presence',
        description:
          'Participating authentically in relevant Reddit discussions and niche communities to drive real traffic, spark brand mentions, and build trust where buyers talk.',
        deliverables: [
          'Subreddit keyword and intent monitoring',
          'Helpful, non-promotional value contributions',
          'Organic referral traffic and branded search lift',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Competitor Authority Conquest',
        description:
          'Checking where your top competitors are getting featured online, uncovering their link profiles, and helping you win stronger, more visible placements.',
        deliverables: [
          'Competitor link gap matrix',
          'High-value target outreach pipeline',
          'Continuous monthly authority growth reports',
        ],
      },
    ],
    keyBenefits: [
      {
        title: 'High-Quality Backlink Creation',
        description: 'Earning strong, relevant links from reputable websites that signal trust and boost rankings.',
      },
      {
        title: 'Guest Posting (External Posting)',
        description: 'Publishing expert articles on established industry blogs to reach new audiences and build authority.',
      },
      {
        title: 'Strategic Reddit Posting',
        description: 'Participating authentically in niche communities to drive real traffic and brand trust.',
      },
      {
        title: 'Competitor Authority Research',
        description: 'Auditing top competitors to systematically win their best featured online placements.',
      },
    ],
    review: {
      clientName: 'Lachlan O’Connor',
      clientRole: 'Principal Partner',
      company: 'O’Connor & Vance Legal',
      quote:
        'The editorial links and Reddit community authority Lead Edge built for us took our legal practice from page 4 to #1 on Google for commercial litigation in Sydney.',
      rating: '5.0 / 5.0',
      metric: '#1 Legal Category Rank',
      image: '/images/about/team-1.webp',
    },
    faqs: [
      {
        question: 'Are backlinks still important for SEO?',
        answer:
          'Yes. High-quality backlinks remain one of Google’s top ranking signals. A few authoritative, relevant editorial links carry more ranking power than thousands of spam directory links.',
      },
      {
        question: 'How do you participate on Reddit safely?',
        answer:
          'We contribute genuine, expert insights to active discussions where prospective buyers seek help, building authentic brand credibility and organic referral traffic without spamming.',
      },
    ],
  },
  {
    slug: 'local-seo',
    serviceCategory: 'seo',
    serviceCategoryName: 'Search & SEO',
    parentHref: '/services/seo',
    title: 'Local SEO',
    tagline: 'Helping Nearby Customers Find, Trust, and Choose You First in Your Area',
    badge: 'WHAT IS LOCAL SEO?',
    heroHeadline: 'Show Up First on Google Maps When Nearby Customers Search.',
    heroSubheadline:
      'Local SEO puts your business at the top of Google Maps and "near me" searches. We set up and manage your Google Business Profile, reviews, and local listings so nearby people call or visit you before your competitors.',
    heroVideo: {
      mp4: '/videos/catalog/seo/video-03.mp4',
      poster: '/videos/catalog/seo/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/seo/video-03-poster.webp',
    statPill: {
      label: 'Local Phone Inquiries Uplift',
      value: '+215% Local Calls',
    },
    guideIntroduction:
      'Over 70% of local phone calls originate directly in Google’s Map 3-pack. Our Local SEO engine optimizes your Google Business Profile, unifies citations across Australian directories, and accelerates 5-star review velocity.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Google Business Profile (GBP) Creation & Verification',
        description:
          'Setting up and verifying your official Google Business Profile from scratch if you don’t have one yet, or taking over and securing ownership.',
        deliverables: [
          'Official Google Business Profile verification',
          'Clean ownership role configuration',
          'Primary & secondary category assignment',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Complete GBP Optimization & Photo Polish',
        description:
          'Fine-tuning your business categories, service areas, high-resolution geotagged photos, business hours, and descriptions so you rank higher on Google Maps.',
        deliverables: [
          'Geotagged high-resolution facility & team photos',
          'Custom product & service menu catalog',
          'Service area boundary definitions',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Regular GMB / GBP Ongoing Posting',
        description:
          'Publishing ongoing weekly updates, promotional offers, fresh photos, and company news directly on your Google profile to keep customers engaged.',
        deliverables: [
          'Weekly Google Post content scheduling',
          'Seasonal promotional announcements',
          'Active business signal generation for Google’s algorithm',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Consistent Local Listings & 5-Star Reviews',
        description:
          'Keeping your business name, address, and phone number (NAP) 100% accurate across 50+ Australian directories while helping you earn genuine customer reviews.',
        deliverables: [
          '50+ Australian directory NAP synchronization',
          'Automated SMS/Email review request funnel',
          'Review response protocol to boost ranking signals',
        ],
      },
    ],
    keyBenefits: [
      {
        title: 'Google Business Profile Creation & Verification',
        description: 'Setting up and verifying your official Google Business Profile from scratch.',
      },
      {
        title: 'Complete GBP Optimization',
        description: 'Fine-tuning categories, service areas, photos, hours, and descriptions to rank higher.',
      },
      {
        title: 'Regular GMB / GBP Posting',
        description: 'Publishing weekly updates, offers, and photos directly on your profile to signal an active business.',
      },
      {
        title: 'Consistent Local Listings & 5-Star Reviews',
        description: 'Synchronizing NAP directory citations and accelerating genuine customer review collection.',
      },
    ],
    review: {
      clientName: 'Sarah Jenkins',
      clientRole: 'Clinical Practice Director',
      company: 'Harbour Allied Health',
      quote:
        'Since Lead Edge optimized our Google Business Profile and local citations, we consistently hold the #1 Map 3-pack spot across Sydney’s eastern suburbs. New patient calls increased by over 45%.',
      rating: '5.0 / 5.0',
      metric: '#1 Map 3-Pack Dominance',
      image: '/images/about/team-1.webp',
    },
    faqs: [
      {
        question: 'Why is Google Maps ranking so critical for local businesses?',
        answer:
          'When users search on mobile for local services, Google shows the Map 3-pack above all organic links. More than 70% of clicks and calls go to those top 3 listings.',
      },
      {
        question: 'How do you handle NAP citation consistency?',
        answer:
          'We synchronize your exact business Name, Address, and Phone number across 50+ reputable Australian platforms (TrueLocal, YellowPages, Apple Maps, Bing Places) to build unbreakable local credibility.',
      },
    ],
  },
  {
    slug: 'technical-seo',
    serviceCategory: 'seo',
    serviceCategoryName: 'Search & SEO',
    parentHref: '/services/seo',
    title: 'Technical SEO',
    tagline: 'Making Sure Your Website Runs Fast, Works Smoothly, and Speaks the Language of Google & AI',
    badge: 'WHAT IS TECHNICAL SEO?',
    heroHeadline: 'Make Your Website Fast, Healthy, and Easy for Google & AI to Read.',
    heroSubheadline:
      'Technical SEO fixes behind-the-scenes issues like slow pages, broken links, and mobile layout bugs. It ensures Google—and AI assistants like ChatGPT—can easily read your site and recommend your business.',
    heroVideo: {
      mp4: '/videos/catalog/seo/video-04.mp4',
      poster: '/videos/catalog/seo/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/seo/video-04-poster.webp',
    statPill: {
      label: 'Core Web Vitals TTFB Speed',
      value: '0.4s Fast Load',
    },
    guideIntroduction:
      'If search engines cannot crawl or parse your site cleanly, even the best content cannot rank. Our Technical SEO framework resolves server latency, injects structured JSON-LD schema, and deploys llms.txt files for AI answer citations.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Custom Schema Creation & Structured Data',
        description:
          'Adding smart, behind-the-scenes JSON-LD code that helps Google display rich details like star ratings, FAQs, prices, and services directly in search results.',
        deliverables: [
          'LocalBusiness, Organization, and Service schema',
          'Rich FAQ snippet and Article structured data',
          'Google Rich Results validation testing',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'robots.txt Setup & Optimization',
        description:
          'Configuring your robots.txt file properly so search engine bots know exactly which pages to crawl and index without wasting crawl budget on duplicate or hidden pages.',
        deliverables: [
          'Optimized robots.txt crawler directives',
          'XML sitemap submission and dynamic auto-generation',
          'Resolution of crawl bloat and server redirect chains',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'llms.txt Implementation for AEO & GEO',
        description:
          'Creating and structuring an llms.txt file so AI models and generative search engines (ChatGPT, Google AI Overviews, Perplexity) can easily ingest your core business info and cite you in AI answers.',
        deliverables: [
          'Standardized /llms.txt file deployment',
          'Entity clarification for generative search engines',
          'AI-assisted citation and prompt recommendation readiness',
        ],
      },
      {
        phase: 'Phase 04',
        title: 'Faster Speed & Mobile-First Health',
        description:
          'Speeding up page load times, fixing broken 404 links, optimizing mobile layouts, and ensuring your site works seamlessly on every phone, tablet, and computer.',
        deliverables: [
          'Sub-second Time to First Byte (TTFB) optimization',
          'Zero Cumulative Layout Shift (CLS) Core Web Vitals',
          'Next-gen WebP/AVIF asset compression pipelines',
        ],
      },
    ],
    keyBenefits: [
      {
        title: 'Custom Schema Creation',
        description: 'Adding smart structured code that helps Google display rich snippets, ratings, and FAQs.',
      },
      {
        title: 'robots.txt Setup & Optimization',
        description: 'Directing search bots properly to crawl and index priority revenue pages without crawl waste.',
      },
      {
        title: 'llms.txt Implementation for AEO & GEO',
        description: 'Creating an llms.txt file so AI models (ChatGPT, Perplexity) easily read and cite your business in AI answers.',
      },
      {
        title: 'Faster Speed & Mobile-First Health',
        description: 'Speeding up page load times and ensuring flawless performance across mobile and desktop devices.',
      },
    ],
    review: {
      clientName: 'Alexander Wright',
      clientRole: 'Principal Architect',
      company: 'Mallee Fold Studio',
      quote:
        'Implementing technical schema and llms.txt made an immediate difference. We now appear consistently in both Google AI Overviews and traditional organic searches for modern architectural design.',
      rating: '5.0 / 5.0',
      metric: '100% Core Web Vitals Score',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      {
        question: 'What is an llms.txt file and why is it important?',
        answer:
          'llms.txt is an emerging web standard designed specifically for Large Language Models. It provides AI search engines (like ChatGPT, Perplexity, and Google AI Overviews) with clean, structured text about your core services, making it easy for AI to cite your business.',
      },
      {
        question: 'How does mobile speed impact SEO rankings?',
        answer:
          'Google uses Mobile-First Indexing and evaluates Core Web Vitals (Largest Contentful Paint, First Input Delay, Cumulative Layout Shift). Sites that load in under 1 second receive preferential ranking placement over slow competitors.',
      },
    ],
  },

  // =========================================================================
  // 2. META ADS MANAGEMENT — 4 CORE DISCIPLINES
  // =========================================================================
  {
    slug: 'campaign-strategy-funnel-alignment',
    serviceCategory: 'ppc',
    serviceCategoryName: 'Meta & Paid Ads',
    parentHref: '/services/ppc',
    title: 'Campaign Strategy & Funnel Alignment',
    tagline: 'Structuring Paid Social Around Real Leads, Bookings, and Sales',
    badge: 'WHAT IS AD STRATEGY?',
    heroHeadline: 'Turn Facebook & Instagram Ads Into Real Customers, Not Just Clicks.',
    heroSubheadline:
      'Running ads should never feel like guessing with your money. We plan every campaign around real phone calls, form inquiries, and sales—showing your ads to people ready to buy.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-01.mp4',
      poster: '/videos/catalog/ppc/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-01-poster.webp',
    statPill: {
      label: 'Average Client ROAS',
      value: '5.2x Verified ROAS',
    },
    guideIntroduction:
      'We combine broad/AI-assisted delivery with warm retargeting and customer lookalikes so prospects see the right message at the right stage, ensuring your landing pages convert high-intent traffic.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Goal-Driven Funnel Setup',
        description: 'Structuring campaigns around leads, purchases, messages, or bookings rather than superficial likes.',
        deliverables: ['Custom conversion event mapping', 'CPA threshold targets', 'Funnel staging specifications'],
      },
      {
        phase: 'Phase 02',
        title: 'Audience & Retargeting Architecture',
        description: 'Combining broad delivery with warm retargeting and customer lookalikes for maximum efficiency.',
        deliverables: ['Audience segmentation roadmap', 'Custom audience seed lists', 'Exclusion logic to prevent wasted spend'],
      },
      {
        phase: 'Phase 03',
        title: 'Landing Page & Offer Alignment',
        description: 'Ensuring your landing pages match ad messaging seamlessly so visitors convert immediately upon clicking.',
        deliverables: ['Ad-to-landing-page message match audit', 'Mobile friction reduction', 'Instant booking flow triggers'],
      },
    ],
    keyBenefits: [
      { title: 'Goal-Driven Setup', description: 'Structured around real revenue outcomes rather than vanity metrics.' },
      { title: 'Audience Modeling', description: 'AI-assisted delivery combined with warm retargeting to maximize conversion.' },
      { title: 'Offer Fit', description: 'Ensures visitors understand next steps immediately after clicking your ad.' },
    ],
    review: {
      clientName: 'Marcus Chen',
      clientRole: 'Founder',
      company: 'Kestrel Robotics Australia',
      quote:
        'Lead Edge structured our Meta ad funnel from cold discovery down to high-intent booking. Our cost per qualified acquisition dropped by 42% in our first month.',
      rating: '5.0 / 5.0',
      metric: '5.4x Verified ROAS',
      image: '/images/about/about-team-creative.webp',
    },
    faqs: [
      { question: 'Do you work in our ad account?', answer: 'Yes. You retain 100% ownership of your Business Manager, ad account, and pixel data.' },
    ],
  },
  {
    slug: 'scroll-stopping-ad-creative-copy',
    serviceCategory: 'ppc',
    serviceCategoryName: 'Meta & Paid Ads',
    parentHref: '/services/ppc',
    title: 'Scroll-Stopping Ad Creative & Copy',
    tagline: 'Creative That Earns Attention in the First 3 Seconds and Drives Action',
    badge: 'WHAT IS AD CREATIVE?',
    heroHeadline: 'Clear Ad Videos and Copy Built for Real Clicks.',
    heroSubheadline:
      'People scroll past boring ads in half a second. We create clear headlines, short videos, and clean images that grab attention right away and explain why your offer is worth clicking.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-02.mp4',
      poster: '/videos/catalog/ppc/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-02-poster.webp',
    statPill: {
      label: 'Conversion Rate Uplift',
      value: '+184% CVR',
    },
    guideIntroduction:
      'We write clear headlines and body copy addressing buyer pain points, continuously testing new angles to prevent audience burnout and scale profitably.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Multi-Angle Creative Testing',
        description: 'Producing distinct visual hooks, vertical video Reels, and static carousels testing different emotional angles.',
        deliverables: ['Weekly 9:16 vertical video cutdowns', 'Visual hook variations', 'Carousel storyboards'],
      },
      {
        phase: 'Phase 02',
        title: 'Direct, Actionable Ad Copywriting',
        description: 'Writing punchy headlines and body text addressing real customer objections and next steps.',
        deliverables: ['High-contrast hook headlines', 'Benefit-led body copy variants', 'Targeted calls to action'],
      },
      {
        phase: 'Phase 03',
        title: 'Ad Fatigue Prevention',
        description: 'Rotating fresh concepts systematically before frequency climbs and performance slips.',
        deliverables: ['Creative refresh schedule', 'Winning angle iteration', 'Ad fatigue monitoring alerts'],
      },
    ],
    keyBenefits: [
      { title: 'Multi-Angle Testing', description: 'Testing visual hooks, Reels, and carousels to see what truly converts.' },
      { title: 'Direct Copy', description: 'Headlines speaking straight to customer pain points and clear next steps.' },
      { title: 'Fatigue Prevention', description: 'Rotating fresh creative concepts systematically to maintain low acquisition costs.' },
    ],
    review: {
      clientName: 'Julian Vance',
      clientRole: 'Marketing Director',
      company: 'StrideFit Activewear',
      quote: 'The weekly hook testing machine Lead Edge built keeps our Meta ads converting consistently month after month without burning out.',
      rating: '5.0 / 5.0',
      metric: '+184% CVR Uplift',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'What formats do you test?', answer: 'We test 9:16 vertical video Reels, square carousels, problem-solution statics, and customer testimonial formats.' },
    ],
  },
  {
    slug: 'tracking-pixel-conversions-api',
    serviceCategory: 'ppc',
    serviceCategoryName: 'Meta & Paid Ads',
    parentHref: '/services/ppc',
    title: 'Tracking, Pixel & Conversions API Setup',
    tagline: 'Pairing Browser and Server-Side Tracking for Unbreakable Attribution',
    badge: 'WHAT IS AD TRACKING?',
    heroHeadline: 'Know Exactly Which Ads Bring You Calls and Sales.',
    heroSubheadline:
      'Without proper tracking, you cannot tell which ads are making money and which are wasting it. We set up reliable conversion tracking so you see every lead and sale clearly.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-03.mp4',
      poster: '/videos/catalog/ppc/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-03-poster.webp',
    statPill: {
      label: 'Event Match Quality Score',
      value: '9.8 / 10 Match',
    },
    guideIntroduction:
      'We link ad performance to actual inquiries, form submissions, and verified purchases rather than superficial clicks, feeding Meta’s AI pristine data.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Pixel + CAPI Alignment',
        description: 'Deploying cloud server-to-server CAPI on Cloudflare or AWS for maximum data reliability.',
        deliverables: ['Server-side GTM setup', 'Conversions API event pipeline', 'Deduplication configuration'],
      },
      {
        phase: 'Phase 02',
        title: 'Funnel & Lead Quality Visibility',
        description: 'Connecting campaigns directly to form completions, calendar bookings, and CRM revenue events.',
        deliverables: ['Custom lead milestone events', 'CRM pipeline integration', 'Looker Studio attribution dashboards'],
      },
    ],
    keyBenefits: [
      { title: 'Pixel + CAPI Alignment', description: 'Pairs browser and server tracking to reliably capture conversions.' },
      { title: 'Lead Quality Visibility', description: 'Connects ad performance to actual inquiries and sales.' },
    ],
    review: {
      clientName: 'David MacIntyre',
      clientRole: 'Managing Director',
      company: 'Highland Commercial Group',
      quote: 'Setting up server-side CAPI recovered over 30% of our untracked phone calls and form leads in Meta Ads Manager.',
      rating: '5.0 / 5.0',
      metric: '9.8 / 10 Match Quality',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Why is CAPI necessary?', answer: 'Browser cookies are blocked by Safari and ad-blockers; CAPI sends encrypted conversion data directly from your server to Meta for accurate attribution.' },
    ],
  },
  {
    slug: 'budget-control-optimization-scaling',
    serviceCategory: 'ppc',
    serviceCategoryName: 'Meta & Paid Ads',
    parentHref: '/services/ppc',
    title: 'Budget Control, Optimization & Scaling',
    tagline: 'Trimming Waste Early and Methodically Scaling Winning Campaigns',
    badge: 'WHAT IS BUDGET SCALING?',
    heroHeadline: 'Stop Wasting Ad Money and Grow Only What Works.',
    heroSubheadline:
      'We check your campaigns daily to pause ads that cost too much and put more budget behind the ads bringing you real customers at a profitable price.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-04.mp4',
      poster: '/videos/catalog/ppc/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-04-poster.webp',
    statPill: {
      label: 'Average Client Spend Scaling',
      value: '+310% Profitable Scale',
    },
    guideIntroduction:
      'We protect your profitability with disciplined scaling protocols and provide plain-English monthly reviews showing exactly what worked and what we are testing next.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Active Spend & Placement Monitoring',
        description: 'Watching cost per result, device efficiency, and negative warning signs before budgets bleed.',
        deliverables: ['Daily bid management', 'Placement pruning', 'Automated budget safeguard rules'],
      },
      {
        phase: 'Phase 02',
        title: 'Methodical Budget Scaling',
        description: 'Incrementally increasing spend on validated campaigns to protect cost per acquisition.',
        deliverables: ['Horizontal scaling across lookalikes', 'Vertical budget ramp-up schedules', 'Margin protection thresholds'],
      },
    ],
    keyBenefits: [
      { title: 'Spend Monitoring', description: 'Trims waste before budgets are lost.' },
      { title: 'Smart Scaling', description: 'Increases budget on proven ads while protecting margins.' },
    ],
    review: {
      clientName: 'Marcus Chen',
      clientRole: 'CEO',
      company: 'Kestrel Robotics',
      quote: 'We scaled our monthly ad spend 4x while maintaining our target acquisition cost. Exceptional discipline.',
      rating: '5.0 / 5.0',
      metric: '4.8x ROAS Target Maintained',
      image: '/images/about/about-team-creative.webp',
    },
    faqs: [
      { question: 'How do you prevent CPA spikes when scaling?', answer: 'We scale budgets incrementally (15–20% every few days) and duplicate winning creatives into fresh broad audience buckets.' },
    ],
  },

  // =========================================================================
  // 3. SOCIAL MEDIA MANAGEMENT — 4 CORE DISCIPLINES
  // =========================================================================
  {
    slug: 'account-profile-management',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Account & Profile Management',
    tagline: 'Clean, Up-to-Date Profiles and Smooth Day-to-Day Account Care',
    badge: 'WHAT IS PROFILE MANAGEMENT?',
    heroHeadline: 'Keep Your Social Pages Professional, Updated, and Active Every Week.',
    heroSubheadline:
      'We handle your bio, profile graphics, links, and daily posting schedule so your business always looks trustworthy and never goes silent online.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-01.mp4',
      poster: '/videos/catalog/social-media/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-01-poster.webp',
    statPill: {
      label: 'Brand Consistency Score',
      value: '100% Up-To-Date',
    },
    guideIntroduction:
      'Your social profile is often the first place prospects look before booking. We maintain complete visual and messaging polish across all channels.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Profile & Bio Optimization',
        description: 'Keeping bio links, highlight covers, banners, and call-to-actions aligned with current business campaigns.',
        deliverables: ['Custom bio copywriting', 'Highlight category covers', 'Link-in-bio funnel optimization'],
      },
      {
        phase: 'Phase 02',
        title: 'Secure Access & Role Management',
        description: 'Configuring safe permissions so your business retains permanent ownership without password sharing.',
        deliverables: ['Business Manager partner access', 'Two-factor security audit', 'Role access specifications'],
      },
    ],
    keyBenefits: [
      { title: 'Profile Polish', description: 'Bios, visuals, and links always aligned with your offers.' },
      { title: 'Safe Access', description: 'Your business retains 100% ownership of every account.' },
      { title: 'Consistent Publishing', description: 'Scheduled reliably so your brand never goes dark.' },
    ],
    review: {
      clientName: 'Fiona Gallagher',
      clientRole: 'Operations Director',
      company: 'Redgum Care Centres',
      quote: 'Our social channels now look like a Fortune 500 company. Clean, active, and professional across Instagram and Facebook.',
      rating: '5.0 / 5.0',
      metric: '100% Brand Alignment',
      image: '/images/about/about-hero.webp',
    },
    faqs: [
      { question: 'Do I share my passwords with you?', answer: 'No. We request agency partner permissions through Meta Business Suite and LinkedIn Page Roles so your passwords remain private.' },
    ],
  },
  {
    slug: 'content-planning-platform-adaptation',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Content Planning & Platform Adaptation',
    tagline: 'Posts Tailored to How People Actually Use Each Platform—Not Lazy Copy-Pasting',
    badge: 'WHAT IS CONTENT PLANNING?',
    heroHeadline: 'Plan & Create Posts That People Actually Enjoy and Share.',
    heroSubheadline:
      'Instead of posting random updates, we plan your monthly content calendar—writing clear captions, short Reels, and graphics tailored to grow your audience and bring in inquiries.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-02.mp4',
      poster: '/videos/catalog/social-media/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-02-poster.webp',
    statPill: {
      label: 'Audience Engagement Growth',
      value: '3.6x Lift',
    },
    guideIntroduction:
      'We plan posts around your seasonal promotions, launches, and service priorities, ensuring nothing goes live without your advance sign-off.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Monthly Content Planning',
        description: 'Mapping upcoming posts around your key offers, client testimonials, and industry trends.',
        deliverables: ['30-day interactive calendar preview', 'Topic theme segmentation', 'Asset staging board'],
      },
      {
        phase: 'Phase 02',
        title: 'Platform-Specific Content Design',
        description: 'Formatting 9:16 vertical Reels for Instagram, executive articles for LinkedIn, and community posts for Facebook.',
        deliverables: ['Native platform formatting', 'High-retention video hooks', 'Custom graphic assets'],
      },
    ],
    keyBenefits: [
      { title: 'Monthly Calendar', description: 'Planned in advance around your seasonal goals.' },
      { title: 'Platform-Specific Formats', description: 'Tailored for Instagram, LinkedIn, and Facebook.' },
      { title: 'Approval Workflow', description: 'Review everything in one place with your green light.' },
    ],
    review: {
      clientName: 'Alexander Wright',
      clientRole: 'Principal Architect',
      company: 'Mallee Fold Studio',
      quote: 'We review the month’s posts in 10 minutes, click approve, and our Instagram and LinkedIn run on autopilot.',
      rating: '5.0 / 5.0',
      metric: '3.6x Engagement Growth',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Can we suggest post topics?', answer: 'Yes! We collaborate directly with your team and integrate your project updates or photos seamlessly into the calendar.' },
    ],
  },
  {
    slug: 'community-engagement-inbox-care',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Community Engagement & Inbox Care',
    tagline: 'Turning Comments and Direct Messages into Trust and Warm Inquiries',
    badge: 'WHAT IS COMMUNITY CARE?',
    heroHeadline: 'Reply Fast to Every Comment and Direct Message From Customers.',
    heroSubheadline:
      'Fast, friendly replies build real customer trust. We monitor your comments and DMs in your brand voice and pass serious buyer inquiries straight to your team.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-03.mp4',
      poster: '/videos/catalog/social-media/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-03-poster.webp',
    statPill: {
      label: 'Average Response Speed',
      value: '< 15 Mins Response',
    },
    guideIntroduction:
      'Social media is a two-way conversation. We spot recurring audience questions so we can create future content around what your buyers care about most.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Timely Daily Replies',
        description: 'Monitoring and responding to post comments and messages with brand-aligned warmth.',
        deliverables: ['Daily comment response protocol', 'Spam and troll filtering', 'Brand voice guidelines compliance'],
      },
      {
        phase: 'Phase 02',
        title: 'Smart Lead & Escalation Routing',
        description: 'Flagging genuine commercial inquiries, price questions, and service bookings for your team.',
        deliverables: ['Direct message lead capture funnel', 'Urgent issue escalation protocols', 'Audience question extraction'],
      },
    ],
    keyBenefits: [
      { title: 'Timely Replies', description: 'Warm, brand-aligned responses that build customer trust.' },
      { title: 'Smart Lead Routing', description: 'Sales inquiries flagged immediately for your team.' },
      { title: 'Audience Insights', description: 'Extracts real questions to guide future marketing.' },
    ],
    review: {
      clientName: 'Sarah Jenkins',
      clientRole: 'Director',
      company: 'Harbour Allied Health',
      quote: 'Lead Edge handles all our clinic’s Instagram DMs and comments. We’ve booked dozens of patients who simply asked a question in our inbox.',
      rating: '5.0 / 5.0',
      metric: '< 15m Response Time',
      image: '/images/about/team-1.webp',
    },
    faqs: [
      { question: 'What happens when someone asks a technical or price question?', answer: 'We use pre-approved response scripts for common queries, and immediately flag complex or high-intent inquiries to your internal staff.' },
    ],
  },
  {
    slug: 'performance-tracking-monthly-adjustments',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Performance Tracking & Monthly Adjustments',
    tagline: 'Clear Monthly Insights That Guide Smarter Content Next Month',
    badge: 'WHAT IS MONTHLY TRACKING?',
    heroHeadline: 'Simple Monthly Reports Showing What Worked and What Brings Leads.',
    heroSubheadline:
      'No confusing jargon. Every month we show you how many people saw your posts, which topics worked best, and what we will improve next month.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-04.mp4',
      poster: '/videos/catalog/social-media/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-04-poster.webp',
    statPill: {
      label: 'Audience Growth Rate',
      value: '+312% Growth',
    },
    guideIntroduction:
      'We analyze what worked and what didn’t to continuously improve your social reach, audience growth, and direct conversion velocity every 30 days.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Plain-English Performance Review',
        description: 'Tracking audience growth, profile clicks, and engagement benchmarks in an easy-to-read monthly summary.',
        deliverables: ['Executive monthly summary report', 'Top 5 performing content breakdown', 'Audience demographic shifts'],
      },
      {
        phase: 'Phase 02',
        title: 'Continuous Strategy Refinement',
        description: 'Using real engagement data and competitor activity to adjust content topics and posting rhythm.',
        deliverables: ['Next-month strategy adjustments', 'Topic expansion recommendations', 'Format experimentation roadmap'],
      },
    ],
    keyBenefits: [
      { title: 'Plain-English Reports', description: 'Clear insights on reach and audience growth without fluff.' },
      { title: 'Continuous Refinement', description: 'Fine-tunes topics and formats each month based on real data.' },
    ],
    review: {
      clientName: 'Fiona Gallagher',
      clientRole: 'Operations Director',
      company: 'Redgum Care Centres',
      quote: 'Their monthly reports actually make sense. We see which posts drove calls and where our audience is growing.',
      rating: '5.0 / 5.0',
      metric: '+312% Reach Expansion',
      image: '/images/about/about-hero.webp',
    },
    faqs: [
      { question: 'What metrics do you track?', answer: 'We track net audience growth, reach, post saves, profile visits, link clicks, and direct inquiry counts.' },
    ],
  },
  {
    slug: 'instagram-growth',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Instagram Growth',
    tagline: 'Consistent Reels, Carousels, and Profile Optimization Built for Real Reach',
    badge: 'WHAT IS INSTAGRAM GROWTH?',
    heroHeadline: 'Turn Your Instagram Profile Into a Consistent Discovery Channel.',
    heroSubheadline:
      'We plan, design, and publish scroll-stopping Reels, educational carousels, and daily Stories tailored to how the Instagram algorithm surfaces new accounts.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-02.mp4',
      poster: '/videos/catalog/social-media/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-02-poster.webp',
    statPill: {
      label: 'Organic Reach Lift',
      value: '3.4x Non-Follower Reach',
    },
    guideIntroduction:
      'Sustainable Instagram growth comes from pairing high-retention Reels with save-worthy carousels and clear bio positioning so profile visitors know exactly what you offer.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Profile & Content Pillar Setup',
        description: 'Optimizing your bio, highlights, and visual grid alongside repeatable weekly content pillars.',
        deliverables: ['Instagram bio & link-in-bio overhaul', 'Reels & carousel pillar roadmap', 'Keyword-rich caption templates'],
      },
      {
        phase: 'Phase 02',
        title: 'Reels Production & Organic Discovery',
        description: 'Editing short-form vertical Reels with strong 3-second hooks, captions, and consistent posting cadence.',
        deliverables: ['Edited Reels & cover graphics', 'Save-worthy carousel posts', 'Monthly reach & follower insights'],
      },
    ],
    keyBenefits: [
      { title: 'Non-Follower Reach', description: 'Reels structured for Instagram Explore and Reels feed discovery.' },
      { title: 'Save & Share Focus', description: 'Carousels designed to earn saves, shares, and profile visits.' },
    ],
    review: {
      clientName: 'Maya Chen',
      clientRole: 'Founder',
      company: 'Atelier Solis',
      quote: 'Our Reels finally started reaching people outside our existing followers, and profile inquiries picked up within the first month.',
      rating: '5.0 / 5.0',
      metric: '3.4x Non-Follower Reach',
      image: '/images/about/about-hero.webp',
    },
    faqs: [
      { question: 'Do you handle both Reels and static carousels?', answer: 'Yes. We combine short-form Reels for new audience discovery with carousels and Stories to build trust and convert profile visitors.' },
    ],
  },
  {
    slug: 'facebook-growth',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'FB Growth',
    tagline: 'Consistent Facebook Page Publishing, Community Groups, and Local Visibility',
    badge: 'WHAT IS FACEBOOK GROWTH?',
    heroHeadline: 'Keep Your Facebook Page Active, Trusted, and Visible to Local Buyers.',
    heroSubheadline:
      'We manage your Facebook Page content, native video posts, community engagement, and local shareability so your brand stays top-of-mind with ready buyers.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-03.mp4',
      poster: '/videos/catalog/social-media/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-03-poster.webp',
    statPill: {
      label: 'Page Engagement',
      value: '+240% Page Reach',
    },
    guideIntroduction:
      'Facebook remains one of the strongest channels for local businesses, service brands, and community-driven products when paired with consistent native posts and fast Messenger replies.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Page Hygiene & Content Adaptation',
        description: 'Cleaning up your Facebook Page details, call-to-action buttons, and native post formats.',
        deliverables: ['Facebook Page & CTA audit', 'Native post & Reel formatting', 'Local community sharing plan'],
      },
      {
        phase: 'Phase 02',
        title: 'Consistent Publishing & Messenger Care',
        description: 'Regular weekly publishing, comment moderation, and timely Messenger inquiry routing.',
        deliverables: ['Scheduled weekly posts & videos', 'Comment & Messenger moderation', 'Monthly page reach report'],
      },
    ],
    keyBenefits: [
      { title: 'Local & Community Reach', description: 'Shareable native posts built for Facebook feeds and local groups.' },
      { title: 'Fast Messenger Replies', description: 'Prompt responses that turn page messages into booked calls.' },
    ],
    review: {
      clientName: 'David Miller',
      clientRole: 'Director',
      company: 'Kestrel Home Services',
      quote: 'Our Facebook Page went from inactive to generating steady weekly Messenger inquiries from local homeowners.',
      rating: '5.0 / 5.0',
      metric: '+240% Page Reach',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Can you cross-post and adapt content from Instagram to Facebook?', answer: 'Yes. We adapt aspect ratios, captions, and links specifically for Facebook rather than blindly cross-posting.' },
    ],
  },
  {
    slug: 'facebook-marketing',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Facebook Marketing',
    tagline: 'Native Feed Reach, Community Groups, and Messenger Lead Flows That Build Local Trust',
    badge: 'WHAT IS FACEBOOK MARKETING?',
    heroHeadline: 'Build an Active Facebook Presence That Drives Local Trust and Inquiries.',
    heroSubheadline:
      'We plan and publish native Facebook posts, short-form Reels, local group shareables, and responsive Messenger workflows tailored to how buyers discover service and retail brands on Facebook.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-03.mp4',
      poster: '/videos/catalog/social-media/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-03-poster.webp',
    statPill: {
      label: 'Organic & Local Reach',
      value: '+240% Page Reach',
    },
    guideIntroduction:
      'Facebook’s algorithm rewards native video, meaningful comment conversations, and active Messenger responsiveness rather than cold outbound link drops.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Page Architecture & Native Content',
        description: 'Optimizing your Page tabs, pinned offers, CTA button, and native post formats built for feed distribution.',
        deliverables: ['Facebook Page & CTA audit', 'Native Reels & photo story calendar', 'Link-in-comments & shareable formats'],
      },
      {
        phase: 'Phase 02',
        title: 'Community Engagement & Messenger Routing',
        description: 'Prompt comment moderation, local group engagement, and fast Messenger replies that capture warm leads.',
        deliverables: ['Daily comment & Messenger care', 'Customer proof & review highlights', 'Monthly reach & inquiry summary'],
      },
    ],
    keyBenefits: [
      { title: 'Native Feed Reach', description: 'Formats built for Facebook distribution instead of low-reach external links.' },
      { title: 'Messenger Lead Care', description: 'Fast, human replies that turn page messages into booked calls.' },
    ],
    review: {
      clientName: 'David Miller',
      clientRole: 'Director',
      company: 'Kestrel Home Services',
      quote: 'Our Facebook Page went from inactive to generating steady weekly Messenger inquiries from local homeowners.',
      rating: '5.0 / 5.0',
      metric: '+240% Page Reach',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Do you manage both Facebook Page posts and Messenger replies?', answer: 'Yes. We handle weekly native publishing, comment replies, and routing genuine Messenger inquiries straight to your team.' },
    ],
  },
  {
    slug: 'instagram-marketing',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Instagram Marketing',
    tagline: 'High-Retention Reels, Save-Worthy Carousels, and Instagram SEO for Non-Follower Reach',
    badge: 'WHAT IS INSTAGRAM MARKETING?',
    heroHeadline: 'Grow Your Instagram With Reels, Carousels, and Search.',
    heroSubheadline:
      'We combine 3-second Reels hooks, educational carousels, keyword-searchable bios, and daily Story sequences so your account reaches non-followers and converts profile visits into DMs.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-02.mp4',
      poster: '/videos/catalog/social-media/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-02-poster.webp',
    statPill: {
      label: 'Non-Follower Reach',
      value: '3.4x Explore Reach',
    },
    guideIntroduction:
      'Modern Instagram growth relies on watch-time in Reels, saves/shares on carousels, and searchable captions—not random static quotes.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Instagram SEO & Visual Grid Identity',
        description: 'Aligning your bio keywords, Story highlights, and pinned posts so profile visitors convert immediately.',
        deliverables: ['Keyword-rich bio & handle optimization', '3 pinned authority posts', 'Visual grid & Story highlight kit'],
      },
      {
        phase: 'Phase 02',
        title: 'Reels Production & Carousel Series',
        description: 'Weekly vertical Reels edited for retention alongside step-by-step carousels built for saves and DM triggers.',
        deliverables: ['Edited vertical Reels with captions', 'Educational carousel series', 'DM keyword & Story CTA workflows'],
      },
    ],
    keyBenefits: [
      { title: 'Explore & Reels Reach', description: 'Short-form hooks engineered to reach audiences beyond existing followers.' },
      { title: 'Save & DM Conversions', description: 'Carousels and Stories designed to spark profile clicks and direct messages.' },
    ],
    review: {
      clientName: 'Maya Chen',
      clientRole: 'Founder',
      company: 'Atelier Solis',
      quote: 'Our Reels finally started reaching people outside our existing followers, and DM inquiries picked up within the first month.',
      rating: '5.0 / 5.0',
      metric: '3.4x Non-Follower Reach',
      image: '/images/about/about-hero.webp',
    },
    faqs: [
      { question: 'Do we need to film everything ourselves?', answer: 'We work with your raw clips, product footage, or remote creator briefings—and handle all scripting, editing, covers, and captions.' },
    ],
  },
  {
    slug: 'linkedin-marketing',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'LinkedIn Marketing',
    tagline: 'Executive Thought Leadership, Document Carousels, and B2B Authority Building',
    badge: 'WHAT IS LINKEDIN MARKETING?',
    heroHeadline: 'LinkedIn Content Built for B2B Trust and Inquiries.',
    heroSubheadline:
      'We ghostwrite founder posts, design high-dwell PDF document carousels, optimize Company Pages, and engage in target buyer threads so your brand earns trust across LinkedIn.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-01.mp4',
      poster: '/videos/catalog/social-media/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-01-poster.webp',
    statPill: {
      label: 'B2B Profile Impressions',
      value: '+380% Buyer Reach',
    },
    guideIntroduction:
      'LinkedIn buyers ignore generic corporate announcements. They engage with real founder stories, PDF frameworks, and sharp industry breakdowns.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Executive Profile & Company Page Positioning',
        description: 'Rewriting your headline, About section, Featured links, and Company Page banner around buyer outcomes.',
        deliverables: ['Founder & executive profile overhaul', 'Featured CTA & lead-magnet setup', 'Voice & topic interview session'],
      },
      {
        phase: 'Phase 02',
        title: 'Document Carousels & Decision-Maker Engagement',
        description: 'Weekly ghostwritten posts, swipeable PDF carousels, and thoughtful commenting on target ICP accounts.',
        deliverables: ['Weekly founder ghostwriting & posts', 'Swipeable PDF document carousels', 'Target buyer comment & DM follow-up'],
      },
    ],
    keyBenefits: [
      { title: 'Human Founder Voice', description: 'Authentic B2B posts distilled from quick 15-minute interviews with your team.' },
      { title: 'High-Dwell PDF Carousels', description: 'Visual frameworks that keep decision-makers reading and visiting your profile.' },
    ],
    review: {
      clientName: 'Marcus Vance',
      clientRole: 'Managing Partner',
      company: 'Strata Advisory',
      quote: 'Prospects now mention our LinkedIn carousels on every intro call. It shortened our enterprise trust-building cycle dramatically.',
      rating: '5.0 / 5.0',
      metric: '+380% ICP Impressions',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'How much time does LinkedIn ghostwriting take from our founders?', answer: 'Just one 20-minute call every two weeks—we handle all writing, PDF carousel design, scheduling, and comment engagement.' },
    ],
  },
  {
    slug: 'youtube-marketing',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'YouTube',
    tagline: 'Search-Driven Long-Form Videos, High-CTR Thumbnails, and Shorts Discovery Funnels',
    badge: 'WHAT IS YOUTUBE GROWTH?',
    heroHeadline: 'YouTube Videos Built to Rank in Search and Bring Leads.',
    heroSubheadline:
      'We research buyer search topics, script retention-paced videos, design click-worthy thumbnails, and repurpose Shorts so every upload compounds views and qualified traffic.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-04.mp4',
      poster: '/videos/catalog/social-media/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-04-poster.webp',
    statPill: {
      label: 'Watch-Time & CTR',
      value: '2.9x Avg Watch Time',
    },
    guideIntroduction:
      'Unlike social feeds where posts vanish in 24 hours, YouTube videos rank in both YouTube and Google Search for years when packaged and edited around real viewer intent.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Topic Research & Packaging Before Filming',
        description: 'Identifying high-intent search queries and designing clickable title + thumbnail concepts upfront.',
        deliverables: ['Search-intent video topic roadmap', 'Pre-shoot title & thumbnail concepts', 'Retention-focused hook & outline'],
      },
      {
        phase: 'Phase 02',
        title: 'Retention Editing, SEO & Shorts Repurposing',
        description: 'Tight editing, chapters, keyword descriptions, end-screens, and YouTube Shorts cut from each long-form video.',
        deliverables: ['Edited long-form videos with chapters', 'A/B tested thumbnail variants', '3–5 YouTube Shorts per episode'],
      },
    ],
    keyBenefits: [
      { title: 'Evergreen Search Traffic', description: 'Videos structured to rank in YouTube Search and Google video carousels.' },
      { title: 'Title & Thumbnail Packaging', description: 'Built for strong click-through rate before a single frame is filmed.' },
    ],
    review: {
      clientName: 'Hannah Brooks',
      clientRole: 'Head of Growth',
      company: 'Veridian Labs',
      quote: 'Our tutorials now rank on page one of Google and YouTube and bring us educated inbound demos every week.',
      rating: '5.0 / 5.0',
      metric: '2.9x Watch-Time Lift',
      image: '/images/about/about-hero.webp',
    },
    faqs: [
      { question: 'Do you manage both long-form YouTube videos and YouTube Shorts?', answer: 'Yes. We pair searchable long-form authority videos with vertical YouTube Shorts to drive top-of-funnel discovery.' },
    ],
  },
  {
    slug: 'pinterest-marketing',
    serviceCategory: 'social-media',
    serviceCategoryName: 'Social Media',
    parentHref: '/services/social-media',
    title: 'Pinterest',
    tagline: 'Visual Search SEO, High-Save Vertical Pins, and Evergreen Storefront Traffic',
    badge: 'WHAT IS PINTEREST MARKETING?',
    heroHeadline: 'Capture High-Intent Visual Searchers Ready to Save, Click, and Buy.',
    heroSubheadline:
      'Pinterest works like a visual search engine. We structure keyword-rich boards, design 2:3 vertical Pins, plan seasonal trends 45 days early, and link every Pin to high-converting pages.',
    heroVideo: {
      mp4: '/videos/catalog/social-media/video-02.mp4',
      poster: '/videos/catalog/social-media/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/social-media/video-02-poster.webp',
    statPill: {
      label: 'Evergreen Referral Clicks',
      value: '+290% Outbound Clicks',
    },
    guideIntroduction:
      'Pinterest users plan purchases weeks in advance. Well-indexed vertical Pins with clean typography and keyword-aligned boards keep driving referral traffic for months.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Pinterest SEO & Seasonal Trend Mapping',
        description: 'Setting up verified Rich Pins, keyword-researched board structures, and 45-day-ahead seasonal calendars.',
        deliverables: ['Business account & Rich Pins setup', 'Keyword-mapped board architecture', 'Seasonal & trend publishing calendar'],
      },
      {
        phase: 'Phase 02',
        title: 'Vertical Pin Design & Link Attribution',
        description: 'Designing fresh 2:3 static and video Pins linking directly to product collections, guides, and lead magnets.',
        deliverables: ['Custom 2:3 static & video Pins', 'Keyword-rich titles & alt text', 'Monthly outbound click & save report'],
      },
    ],
    keyBenefits: [
      { title: 'Visual Search Intent', description: 'Reaches shoppers actively planning home, fashion, beauty, lifestyle, and B2B projects.' },
      { title: 'Long-Tail Traffic Lifespan', description: 'Pins continue earning impressions and website clicks long after publishing.' },
    ],
    review: {
      clientName: 'Claire Bennett',
      clientRole: 'Ecommerce Director',
      company: 'Lumina Homeware',
      quote: 'Pinterest quietly became our second-largest organic traffic driver for product collections without ongoing ad spend.',
      rating: '5.0 / 5.0',
      metric: '+290% Referral Traffic',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Which businesses get the best results from Pinterest?', answer: 'Ecommerce, home & interiors, fashion, beauty, food, wellness, events, and visually driven SaaS or service brands.' },
    ],
  },

  // =========================================================================
  // 4. EMAIL MARKETING SERVICES — 4 CORE DISCIPLINES
  // =========================================================================
  {
    slug: 'targeted-email-campaigns',
    serviceCategory: 'email-marketing',
    serviceCategoryName: 'Email Marketing',
    parentHref: '/services/email-marketing',
    title: 'Targeted Email Campaigns',
    tagline: 'Relevant, Well-Timed Campaigns Built Around Launches, Offers, and Real Needs',
    badge: 'WHAT ARE EMAIL CAMPAIGNS?',
    heroHeadline: 'Send Helpful Updates & Offers Directly to Your Customers’ Inbox.',
    heroSubheadline:
      'Social media algorithms hide your posts, but email reaches your customers directly. We write and send clean newsletters and promotions that turn subscribers into repeat buyers.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-01.mp4',
      poster: '/videos/catalog/ppc/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-01-poster.webp',
    statPill: {
      label: 'Average Open Rate Achieved',
      value: '44.8% Open Rate',
    },
    guideIntroduction:
      'Rather than sending one-size-fits-all blasts, we segment your subscribers by behavior and interest, crafting engaging copy with focused calls-to-action.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Audience Segmentation',
        description: 'Grouping subscribers by purchase history, service interest, and engagement level so every email feels relevant.',
        deliverables: ['High-intent customer segments', 'VIP buyer lists', 'Inactive contact filters'],
      },
      {
        phase: 'Phase 02',
        title: 'Engaging Copywriting & Visual Design',
        description: 'Writing natural, engaging emails with compelling subject lines, clear hooks, and focused calls-to-action.',
        deliverables: ['Mobile-optimized responsive layouts', 'High-CTR subject line tests', 'Engaging brand copy'],
      },
      {
        phase: 'Phase 03',
        title: 'Editorial & Launch Calendars',
        description: 'Planning regular newsletters, seasonal promotions, and service announcements ahead of time.',
        deliverables: ['Quarterly campaign calendar', 'Seasonal offer sequences', 'Product/service launch roadmaps'],
      },
    ],
    keyBenefits: [
      { title: 'Audience Segmentation', description: 'Grouping subscribers so every email feels relevant.' },
      { title: 'Engaging Copy', description: 'Clear, natural writing with strong hooks and focused CTAs.' },
      { title: 'Launch Calendars', description: 'Regular newsletters and seasonal promotions planned ahead.' },
    ],
    review: {
      clientName: 'David MacIntyre',
      clientRole: 'Managing Director',
      company: 'Highland Group',
      quote: 'Our monthly email newsletter drives more repeat commercial consulting engagements than all our social channels combined.',
      rating: '5.0 / 5.0',
      metric: '44.8% Open Rate',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'How often should we send emails?', answer: 'For most service and local businesses, 2 to 4 high-value emails per month keeps you top of mind without fatiguing subscribers.' },
    ],
  },
  {
    slug: 'automated-email-flows',
    serviceCategory: 'email-marketing',
    serviceCategoryName: 'Email Marketing',
    parentHref: '/services/email-marketing',
    title: 'Automated Email Flows',
    tagline: 'The Right Message Sent Automatically at the Exact Moment a Subscriber Acts',
    badge: 'WHAT IS EMAIL AUTOMATION?',
    heroHeadline: 'Follow Up With New Leads and Past Buyers Automatically 24/7.',
    heroSubheadline:
      'When someone signs up or leaves items in their cart, automated emails follow up right away—welcoming them, answering questions, and bringing back lost sales while you sleep.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-02.mp4',
      poster: '/videos/catalog/ppc/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-02-poster.webp',
    statPill: {
      label: 'Automated Revenue Share',
      value: '+38% Flow Revenue',
    },
    guideIntroduction:
      'Automated sequences catch high-intent prospects who showed interest but did not finish booking, nurturing them gently without aggressive discounting.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Welcome Series & Brand Introduction',
        description: 'Greeting new subscribers, sharing your brand story, setting expectations, and introducing your core solutions.',
        deliverables: ['3-part welcome automation sequence', 'Core offer introduction', 'Trust-building founder story email'],
      },
      {
        phase: 'Phase 02',
        title: 'Abandoned Cart & Inquiry Follow-Ups',
        description: 'Gently reminding shoppers or prospects who left items or booking forms behind without unnecessary discounting.',
        deliverables: ['Timed browse and cart abandonment triggers', 'Objection-clearing email copy', 'Urgency reminders'],
      },
      {
        phase: 'Phase 03',
        title: 'Post-Purchase & Re-Engagement Sequences',
        description: 'Driving repeat purchases, requesting genuine reviews, and re-engaging subscribers who have gone quiet.',
        deliverables: ['Review request automation', 'Cross-sell and repeat order triggers', 'Sunset unengaged contact flows'],
      },
    ],
    keyBenefits: [
      { title: 'Welcome Series', description: 'Greets new subscribers and introduces your brand story.' },
      { title: 'Abandoned Inquiries', description: 'Recovers high-intent prospects who did not finish booking.' },
      { title: 'Post-Purchase Flows', description: 'Drives repeat orders, reviews, and customer re-engagement.' },
    ],
    review: {
      clientName: 'Marcus Chen',
      clientRole: 'CEO',
      company: 'Kestrel Robotics',
      quote: 'The automated welcome and nurture sequence Lead Edge installed converts cold leads into qualified sales calls around the clock.',
      rating: '5.0 / 5.0',
      metric: '+38% Flow Revenue',
      image: '/images/about/about-team-creative.webp',
    },
    faqs: [
      { question: 'What is the most profitable email flow?', answer: 'The Welcome Series and the Abandoned Browse/Cart sequences typically generate the highest return per recipient.' },
    ],
  },
  {
    slug: 'template-design-conversion-testing',
    serviceCategory: 'email-marketing',
    serviceCategoryName: 'Email Marketing',
    parentHref: '/services/email-marketing',
    title: 'Template Design & Conversion Testing',
    tagline: 'Clean, Mobile-Friendly Emails Tested to Earn More Clicks and Actions',
    badge: 'WHAT IS EMAIL DESIGN?',
    heroHeadline: 'Clean, Easy-to-Read Emails That Look Great on Every Phone.',
    heroSubheadline:
      'Most people check email on their phone. We design clean, branded templates with clear buttons and test subject lines so more people open your emails and click through.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-03.mp4',
      poster: '/videos/catalog/ppc/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-03-poster.webp',
    statPill: {
      label: 'Click-Through Rate Uplift',
      value: '+42% CTR Lift',
    },
    guideIntroduction:
      'Over 65% of emails are opened on mobile devices. We engineer responsive, accessible templates that look editorial and convert clicks into bookings.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Responsive Brand Template System',
        description: 'Designing custom layouts matching your brand typography, colors, and button styles in Klaviyo or Mailchimp.',
        deliverables: ['Mobile-first modular templates', 'Dark-mode email compatibility', 'Reusable content blocks'],
      },
      {
        phase: 'Phase 02',
        title: 'A/B Testing & Optimization',
        description: 'Experimenting with subject lines, preview text, send timing, and call-to-action placement to lift performance.',
        deliverables: ['Subject line test framework', 'Send-time optimization', 'CTR heat-mapping analysis'],
      },
    ],
    keyBenefits: [
      { title: 'Responsive Templates', description: 'Sharp, effortless reading on phones and desktops.' },
      { title: 'A/B Testing', description: 'Tests subject lines and CTAs to continuously lift performance.' },
    ],
    review: {
      clientName: 'Julian Vance',
      clientRole: 'Marketing Director',
      company: 'StrideFit',
      quote: 'Their mobile email templates increased our click-through rate by 42%. Clean, readable, and highly effective.',
      rating: '5.0 / 5.0',
      metric: '+42% CTR Lift',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Do you test dark mode?', answer: 'Yes. All our email templates are tested across Apple Mail, Gmail, and Outlook in both light and dark mode.' },
    ],
  },
  {
    slug: 'platform-setup-migration-list-growth',
    serviceCategory: 'email-marketing',
    serviceCategoryName: 'Email Marketing',
    parentHref: '/services/email-marketing',
    title: 'Platform Setup, Migration & List Growth',
    tagline: 'The Right Tools, Healthy Subscriber Lists, and Reliable Inbox Placement',
    badge: 'WHAT IS EMAIL SETUP?',
    heroHeadline: 'Make Sure Your Emails Land in the Main Inbox—Not Spam.',
    heroSubheadline:
      'We set up your email platform (like Klaviyo or Mailchimp), verify your domain security so emails avoid spam folders, and add clean sign-up forms to grow your subscriber list.',
    heroVideo: {
      mp4: '/videos/catalog/ppc/video-04.mp4',
      poster: '/videos/catalog/ppc/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/ppc/video-04-poster.webp',
    statPill: {
      label: 'Inbox Placement Rate',
      value: '99.4% Deliverability',
    },
    guideIntroduction:
      'Clean hygiene avoids spam traps. We remove hard bounces and inactive addresses, verifying DNS authentication to keep your deliverability pristine.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Platform Tool Setup & Migration',
        description: 'Configuring or safely migrating subscriber lists, tags, and flows across platforms without data loss.',
        deliverables: ['Platform migration roadmap', 'Segment and tag mapping', 'Historical data verification'],
      },
      {
        phase: 'Phase 02',
        title: 'Website Lead Capture & Opt-Ins',
        description: 'Turning website visitors into subscribers with non-intrusive, relevant sign-up forms and lead magnets.',
        deliverables: ['Custom lead capture forms', 'Exit-intent opt-in modals', 'Lead magnet delivery automations'],
      },
      {
        phase: 'Phase 03',
        title: 'List Hygiene & SPF/DKIM Deliverability',
        description: 'Pruning hard bounces, verifying SPF, DKIM, and DMARC alignment to ensure emails reach the primary inbox.',
        deliverables: ['DNS authentication setup (SPF/DKIM/DMARC)', 'Inactive contact pruning', 'Deliverability health check'],
      },
    ],
    keyBenefits: [
      { title: 'Tool Setup & Migration', description: 'Safely moves lists and flows across Klaviyo, Mailchimp, or ActiveCampaign.' },
      { title: 'Lead Capture', description: 'Converts website visitors into subscribers with clean sign-up forms.' },
      { title: 'Deliverability Care', description: 'Prunes bounces and aligns SPF/DKIM to land in the inbox.' },
    ],
    review: {
      clientName: 'Alexander Wright',
      clientRole: 'Principal Architect',
      company: 'Mallee Fold Studio',
      quote: 'Migrating our list to Klaviyo and setting up SPF/DKIM authentication took our inbox deliverability to 99.4%. No more spam folder issues.',
      rating: '5.0 / 5.0',
      metric: '99.4% Deliverability',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'What is SPF, DKIM, and DMARC?', answer: 'These are DNS security records that verify you actually sent the email, preventing spoofing and ensuring Gmail and Yahoo deliver your messages to the inbox.' },
    ],
  },

  // =========================================================================
  // 5. WEB DEVELOPMENT & ARCHITECTURE — 4 CORE DISCIPLINES
  // =========================================================================
  {
    slug: 'nextjs-react-applications',
    serviceCategory: 'web-development',
    serviceCategoryName: 'Web Development',
    parentHref: '/services/web-development',
    title: 'Custom Next.js Websites',
    tagline: 'Fast, Modern Websites Built Custom for Your Business',
    badge: 'WHAT IS CUSTOM WEB DESIGN?',
    heroHeadline: 'A Fast, Modern Website Built to Win Trust and Customers.',
    heroSubheadline:
      'Slow or outdated template websites cost you customers. We design and build custom websites from scratch that load instantly, look great on phones, and clearly explain what you offer.',
    heroVideo: {
      mp4: '/videos/catalog/web-development/video-01.mp4',
      poster: '/videos/catalog/web-development/video-01-poster.webp',
    },
    heroImage: '/videos/catalog/web-development/video-01-poster.webp',
    statPill: {
      label: 'Mobile Page Speed Benchmark',
      value: '0.4s Load Speed',
    },
    guideIntroduction:
      'Every 100ms of latency costs conversions. We build modern, clean React architectures that deliver instant navigation and frictionless user experiences.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'React Server Components & SSR',
        description: 'Rendering content at the global edge to achieve near-instant initial paint and eliminate layout shift.',
        deliverables: ['Next.js 15 App Router architecture', 'Server-side rendering (SSR)', 'Dynamic edge caching'],
      },
    ],
    keyBenefits: [
      { title: 'Sub-Second Speed', description: '0.4s load speed on mobile devices.' },
      { title: '100 Lighthouse', description: 'Perfect performance, accessibility, and SEO audit scores.' },
    ],
    review: {
      clientName: 'David MacIntyre',
      clientRole: 'Managing Director',
      company: 'Highland Commercial',
      quote: 'Our new Next.js site loads instantly. Bounce rates dropped by 34% immediately after launch.',
      rating: '5.0 / 5.0',
      metric: '0.4s Load Time',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Why use Next.js over WordPress?', answer: 'Next.js produces pre-rendered static code with zero database bloat, making it 5x to 10x faster and immune to standard WordPress security vulnerabilities.' },
    ],
  },
  {
    slug: 'conversion-rate-optimization',
    serviceCategory: 'web-development',
    serviceCategoryName: 'Web Development',
    parentHref: '/services/web-development',
    title: 'Conversion Rate Optimization (CRO)',
    tagline: 'Turning Passive Traffic into Confirmed Inquiries, Calls, and Bookings',
    badge: 'WHAT IS CONVERSION OPTIMIZATION?',
    heroHeadline: 'Turn More Website Visitors Into Calls, Bookings, and Sales.',
    heroSubheadline:
      'Getting traffic is only half the job. We improve your buttons, forms, and page flow so people who visit your website easily understand what to do next and actually reach out.',
    heroVideo: {
      mp4: '/videos/catalog/web-development/video-02.mp4',
      poster: '/videos/catalog/web-development/video-02-poster.webp',
    },
    heroImage: '/videos/catalog/web-development/video-02-poster.webp',
    statPill: {
      label: 'Direct Inquiry Conversion Lift',
      value: '+42% Form Inquiries',
    },
    guideIntroduction:
      'We eliminate decision fatigue with clear visual hierarchy, scannable value points, and single-tap inquiry actions.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Conversion Wireframe Blueprint',
        description: 'Designing user pathways that guide prospects smoothly from discovery to confirmed consultation.',
        deliverables: ['Conversion wireframes', 'Mobile-sticky CTA triggers', 'Form friction reduction'],
      },
    ],
    keyBenefits: [
      { title: 'Friction-Free Funnels', description: 'Streamlined multi-step inquiry forms.' },
      { title: '+42% Conversion', description: 'Engineered specifically to turn traffic into pipeline.' },
    ],
    review: {
      clientName: 'Lachlan O’Connor',
      clientRole: 'Partner',
      company: 'O’Connor Legal',
      quote: 'The inquiry form Lead Edge designed increased our qualified consultation bookings by 42%.',
      rating: '5.0 / 5.0',
      metric: '+42% CVR Lift',
      image: '/images/about/team-1.webp',
    },
    faqs: [
      { question: 'How do you optimize mobile conversion?', answer: 'We place thumb-friendly sticky action triggers, eliminate unnecessary form fields, and ensure instant sub-second loading.' },
    ],
  },
  {
    slug: 'speed-sub-second-edge-infrastructure',
    serviceCategory: 'web-development',
    serviceCategoryName: 'Web Development',
    parentHref: '/services/web-development',
    title: 'Speed & Global Performance',
    tagline: 'Fast Page Loading & Smooth Mobile Experience',
    badge: 'WHAT IS WEBSITE SPEED?',
    heroHeadline: 'Make Every Page Load in Under a Second on Phones and Desktops.',
    heroSubheadline:
      'Visitors leave if a website takes more than 3 seconds to load. We optimize images, code, and hosting so your website opens almost instantly—keeping visitors engaged and helping your Google ranking.',
    heroVideo: {
      mp4: '/videos/catalog/web-development/video-03.mp4',
      poster: '/videos/catalog/web-development/video-03-poster.webp',
    },
    heroImage: '/videos/catalog/web-development/video-03-poster.webp',
    statPill: {
      label: 'Core Web Vitals Benchmark',
      value: '100 / 100 Score',
    },
    guideIntroduction:
      'Edge infrastructure caches content geographically closest to your visitors, providing consistent sub-second speeds.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Global Edge Caching',
        description: 'Routing requests to local Sydney and Melbourne edge nodes for immediate rendering.',
        deliverables: ['Edge caching rules', 'Asset optimization pipeline', 'Zero CLS layout stabilization'],
      },
    ],
    keyBenefits: [
      { title: 'Global Edge Caching', description: 'Sub-second response times across all Australian cities.' },
      { title: 'Asset Pipelines', description: 'Automated WebP/AVIF compression with zero quality loss.' },
    ],
    review: {
      clientName: 'Sarah Jenkins',
      clientRole: 'Director',
      company: 'Harbour Health',
      quote: 'Our site loads in the blink of an eye. Patients love how fast and smooth booking an appointment feels.',
      rating: '5.0 / 5.0',
      metric: '0.4s Global Edge Load',
      image: '/images/about/team-1.webp',
    },
    faqs: [
      { question: 'What CDN do you use?', answer: 'We deploy on Vercel and Cloudflare Edge networks with server locations in Sydney, Melbourne, and Brisbane.' },
    ],
  },
  {
    slug: 'custom-lead-booking-funnels',
    serviceCategory: 'web-development',
    serviceCategoryName: 'Web Development',
    parentHref: '/services/web-development',
    title: 'Custom Lead & Booking Funnels',
    tagline: 'Direct Calendar Integrations, Multi-Step Intakes, and CRM Sync',
    badge: 'WHAT ARE BOOKING FUNNELS?',
    heroHeadline: 'Let Customers Book Calls or Request Quotes Without Back-and-Forth.',
    heroSubheadline:
      'We connect clean quote forms and online booking calendars directly to your website and inbox—so new leads can pick a time or share their needs in seconds.',
    heroVideo: {
      mp4: '/videos/catalog/web-development/video-04.mp4',
      poster: '/videos/catalog/web-development/video-04-poster.webp',
    },
    heroImage: '/videos/catalog/web-development/video-04-poster.webp',
    statPill: {
      label: 'Lead Capture Automation',
      value: '100% Automated CRM Sync',
    },
    guideIntroduction:
      'Automated scheduling eliminates the back-and-forth email delay, securing customer appointments while buyer intent is at its highest.',
    guidePhases: [
      {
        phase: 'Phase 01',
        title: 'Interactive Booking Embeds',
        description: 'Integrating seamless calendar scheduling with SMS reminders and automatic CRM lead creation.',
        deliverables: ['Custom multi-step intake flow', 'Calendar scheduling engine', 'Webhook CRM synchronization'],
      },
    ],
    keyBenefits: [
      { title: 'Automated Scheduling', description: 'Book appointments directly on your site without back-and-forth.' },
      { title: 'CRM Sync', description: 'Feeds lead data directly into HubSpot, Salesforce, or your custom CRM.' },
    ],
    review: {
      clientName: 'Alexander Wright',
      clientRole: 'Principal Architect',
      company: 'Mallee Fold Studio',
      quote: 'Clients book strategy consultations right on our website. It has completely eliminated calendar phone tag.',
      rating: '5.0 / 5.0',
      metric: '100% Automated Intake',
      image: '/images/about/about-team-table.webp',
    },
    faqs: [
      { question: 'Which CRMs can you integrate with?', answer: 'We integrate with HubSpot, Salesforce, ActiveCampaign, Zoho, HighLevel, and custom Webhooks via Zapier or Make.' },
    ],
  },
];

export const SUBSERVICE_BEFORE_AFTER: Record<string, SubServiceBeforeAfter> = {
  'on-page-seo': {
    beforeImage: '/images/services/seo/seo-audit.webp',
    afterImage: '/images/subservices/seo/on-page-seo-after.jpg',
    beforeHeadline: 'Page 4+ · Buried Copy',
    beforePoints: ['0.7% Click CTR', '110 visits / mo'],
    afterHeadline: 'Top 3 Search Dominance',
    afterPoints: ['+184% Organic Lift', '4.9% Search CTR'],
  },
  'off-page-seo': {
    beforeImage: '/images/pages/P14-blog-ads-16x10.webp',
    afterImage: '/images/subservices/seo/off-page-seo-after.jpg',
    beforeHeadline: 'DR 18 · Zero Press Trust',
    beforePoints: ['Low Authority Links', '0 PR Mentions'],
    afterHeadline: 'Editorial Authority Hub',
    afterPoints: ['DR 62 Verified', '+240% Ref Traffic'],
  },
  'local-seo': {
    beforeImage: '/images/services/seo/seo-authority.webp',
    afterImage: '/images/subservices/seo/local-seo-after.jpg',
    beforeHeadline: 'Map Rank #14 · Invisible',
    beforePoints: ['4 Calls / mo', '3.2★ Stagnant'],
    afterHeadline: '#1 Google Map Pack',
    afterPoints: ['86 Calls / mo', '4.9★ · 184 Reviews'],
  },
  'technical-seo': {
    beforeImage: '/videos/catalog/web-development/video-07-poster.webp',
    afterImage: '/images/services/seo/seo-network.webp',
    beforeHeadline: '4.6s Load · Crawl Bloat',
    beforePoints: ['38% Index Errors', 'No Schema'],
    afterHeadline: '0.4s Clean Crawl Architecture',
    afterPoints: ['100% Core Vitals', 'Full AI GEO Ready'],
  },
  'campaign-strategy-funnel-alignment': {
    beforeImage: '/images/services/meta-ads/meta-testing.webp',
    afterImage: '/images/subservices/ppc/campaign-strategy-after.jpg',
    beforeHeadline: 'Leaky Cold Ad Traffic',
    beforePoints: ['0.9x Blended ROAS', '$142 Cost/Lead'],
    afterHeadline: 'Precision Paid Pipeline',
    afterPoints: ['4.9x Blended ROAS', '$34 Cost/Lead'],
  },
  'scroll-stopping-ad-creative-copy': {
    beforeImage: '/videos/catalog/ppc/video-07-poster.webp',
    afterImage: '/images/services/meta-ads/meta-creative.webp',
    beforeHeadline: 'High Ad Fatigue · 0.5% CTR',
    beforePoints: ['Static Stock Pics', 'Skippable Hooks'],
    afterHeadline: 'Cinema Hook Diversity',
    afterPoints: ['3.4% Thumb-Stop', '-46% CPA Drop'],
  },
  'tracking-pixel-conversions-api': {
    beforeImage: '/videos/catalog/social-media/video-02-poster.webp',
    afterImage: '/images/hero/hero-13-northpath-laptop-code-9x16.webp',
    beforeHeadline: '45% Dark Signal Loss',
    beforePoints: ['Broken Pixel Events', 'Blind Ad Spend'],
    afterHeadline: '100% Server-Side CAPI',
    afterPoints: ['9.4/10 Match Score', 'Verified Revenue'],
  },
  'budget-control-optimization-scaling': {
    beforeImage: '/videos/catalog/ppc/video-09-poster.webp',
    afterImage: '/images/hero/hero-17-lumen-gold-ring-4x5.webp',
    beforeHeadline: 'Burned Budget · Uncapped Bids',
    beforePoints: ['Wasted Broad Terms', 'Flat Margin'],
    afterHeadline: 'Disciplined Profit Scale',
    afterPoints: ['3.2x Scaled Spend', '+210% Net Margin'],
  },
  'account-profile-management': {
    beforeImage: '/images/pages/P06-services-social-calendar-4x5.webp',
    afterImage: '/images/subservices/social/account-profile-after.jpg',
    beforeHeadline: 'Dormant Off-Brand Bio',
    beforePoints: ['Dead Link Tree', 'Inconsistent Grid'],
    afterHeadline: 'Cohesive Flagship Profile',
    afterPoints: ['+190% Profile Visits', 'Editorial Visuals'],
  },
  'content-planning-platform-adaptation': {
    beforeImage: '/images/services/video-photo/video-photo-concept.webp',
    afterImage: '/images/subservices/social/content-planning-after.jpg',
    beforeHeadline: 'Last-Minute Random Posts',
    beforePoints: ['3-Week Silence Gaps', '240 Avg Views'],
    afterHeadline: 'Omnichannel Story Studio',
    afterPoints: ['16+ Monthly Reels', '+420% Org Reach'],
  },
  'community-engagement-inbox-care': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/community-engagement-after.jpg',
    beforeHeadline: '48hr+ Ignored DMs',
    beforePoints: ['Lost Hot Inquiries', 'Unanswered Comments'],
    afterHeadline: 'White-Glove DM Concierge',
    afterPoints: ['<15m Avg Reply', '3.4x DM Bookings'],
  },
  'performance-tracking-monthly-adjustments': {
    beforeImage: '/images/services/seo/seo-reporting.webp',
    afterImage: '/images/subservices/social/performance-tracking-after.jpg',
    beforeHeadline: 'Guesswork Vanity Likes',
    beforePoints: ['Zero Pipeline Data', 'No Sprint Audits'],
    afterHeadline: 'Revenue-Linked Intelligence',
    afterPoints: ['Weekly Hook Pivots', '+165% Lead Share'],
  },
  'instagram-growth': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/community-engagement-after.jpg',
    beforeHeadline: 'Low Non-Follower Reach',
    beforePoints: ['Inconsistent Reels', 'Static Grid Only'],
    afterHeadline: 'Algorithmic Reels & Carousels',
    afterPoints: ['3.4x Explore Reach', 'Daily Story Funnels'],
  },
  'facebook-growth': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/performance-tracking-after.jpg',
    beforeHeadline: 'Quiet Facebook Page',
    beforePoints: ['Missed Messenger Leads', 'Low Local Shares'],
    afterHeadline: 'Active Community & Page Reach',
    afterPoints: ['+240% Page Reach', 'Fast Messenger Care'],
  },
  'facebook-marketing': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/performance-tracking-after.jpg',
    beforeHeadline: 'Low-Reach Link Drops',
    beforePoints: ['Ignored Messenger Inbox', 'Quiet Page Feed'],
    afterHeadline: 'Native Reach & Messenger Leads',
    afterPoints: ['+240% Page Reach', 'Fast Lead Routing'],
  },
  'instagram-marketing': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/community-engagement-after.jpg',
    beforeHeadline: 'Low Non-Follower Reach',
    beforePoints: ['Static Posts Only', 'Zero Search SEO'],
    afterHeadline: 'Reels Hooks & Searchable Grid',
    afterPoints: ['3.4x Explore Reach', 'Daily Story & DM Flow'],
  },
  'linkedin-marketing': {
    beforeImage: '/images/services/seo/seo-reporting.webp',
    afterImage: '/images/subservices/social/content-planning-after.jpg',
    beforeHeadline: 'Generic Company Updates',
    beforePoints: ['Low Dwell Time', 'Zero Inbound DMs'],
    afterHeadline: 'Founder Voice & PDF Carousels',
    afterPoints: ['+380% Buyer Reach', 'Inbound B2B Calls'],
  },
  'youtube-marketing': {
    beforeImage: '/images/services/social-media/social-production.webp',
    afterImage: '/images/subservices/social/performance-tracking-after.jpg',
    beforeHeadline: 'Low-CTR Unstructured Uploads',
    beforePoints: ['No Search Packaging', 'Early Drop-Off'],
    afterHeadline: 'Search-Intent Video & Shorts',
    afterPoints: ['2.9x Watch Time', 'Evergreen Rankings'],
  },
  'pinterest-marketing': {
    beforeImage: '/images/services/social-media/social-calendar.webp',
    afterImage: '/images/subservices/social/content-planning-after.jpg',
    beforeHeadline: 'Untagged Repins Only',
    beforePoints: ['No Keyword Boards', 'Dead Outbound Links'],
    afterHeadline: 'Visual Search & Rich Pins',
    afterPoints: ['+290% Referral Clicks', '45-Day Trend Lead'],
  },
  'targeted-email-campaigns': {
    beforeImage: '/images/hero/hero-07-ember-roasters-coffee-4x5.webp',
    afterImage: '/images/subservices/email/targeted-campaigns-after.jpg',
    beforeHeadline: 'Generic Batch Blasts',
    beforePoints: ['9% Open Rate', '0.3% Click Share'],
    afterHeadline: 'Editorial VIP Broadcasts',
    afterPoints: ['44% Open Rate', '32% Owned Revenue'],
  },
  'automated-email-flows': {
    beforeImage: '/images/services/social-media/social-production.webp',
    afterImage: '/images/subservices/email/automated-flows-after.jpg',
    beforeHeadline: 'Manual Follow-Up Gaps',
    beforePoints: ['0 Cart Recovery', '78% Churn Rate'],
    afterHeadline: '24/7 Retention Engine',
    afterPoints: ['$18k+/mo Autopilot', '24% Cart Save'],
  },
  'template-design-conversion-testing': {
    beforeImage: '/images/pages/P12-blog-featured-16x9.webp',
    afterImage: '/images/home/showcase-06-botanical-brand.webp',
    beforeHeadline: 'Broken Mobile Layouts',
    beforePoints: ['Clipped Dark Mode', 'Weak Text CTAs'],
    afterHeadline: 'Flagship Dark-Mode Kits',
    afterPoints: ['+2.8x Click CTR', 'Clean A/B Winners'],
  },
  'platform-setup-migration-list-growth': {
    beforeImage: '/videos/catalog/social-media/video-03-poster.webp',
    afterImage: '/images/services/web-development/web-deployment.webp',
    beforeHeadline: 'Spam Folder Placement',
    beforePoints: ['Missing DMARC/DKIM', 'Stalled List'],
    afterHeadline: '99.4% Primary Inbox Delivery',
    afterPoints: ['Verified Sender DNS', '+310% List Signups'],
  },
  'nextjs-react-applications': {
    beforeImage: '/images/pages/P07-services-web-hero-16x9.webp',
    afterImage: '/images/subservices/web/nextjs-apps-after.jpg',
    beforeHeadline: 'Bloated Plugin Site',
    beforePoints: ['4.9s Mobile Lag', 'Security Patches'],
    afterHeadline: 'Edge Next.js 15 Flagship',
    afterPoints: ['0.4s Page Load', '100 Lighthouse'],
  },
  'conversion-rate-optimization': {
    beforeImage: '/images/about/about-team-whiteboard.webp',
    afterImage: '/images/pages/P08-services-web-devices-16x9.webp',
    beforeHeadline: 'Confusing High-Bounce UI',
    beforePoints: ['0.8% Site Conv Rate', '72% Form Dropoff'],
    afterHeadline: 'Frictionless Buyer Runway',
    afterPoints: ['+145% Conv Uplift', '3.9% Lead Rate'],
  },
  'speed-sub-second-edge-infrastructure': {
    beforeImage: '/images/about/about-team-meeting.webp',
    afterImage: '/images/services/video-photo/video-photo-color.webp',
    beforeHeadline: 'Single-Server Bottleneck',
    beforePoints: ['3.8s TTFB Spike', 'Timeout Risk'],
    afterHeadline: 'Global Edge CDN Mesh',
    afterPoints: ['38ms Global TTFB', '99.99% Uptime'],
  },
  'custom-lead-booking-funnels': {
    beforeImage: '/images/hero/hero-15-form-fern-livingroom-4x5.webp',
    afterImage: '/images/hero/hero-02-hillcrest-homes-4x5.webp',
    beforeHeadline: 'Static Slow Contact Forms',
    beforePoints: ['No Calendar Sync', 'Lost Hot Leads'],
    afterHeadline: 'Instant Qualified Calendar',
    afterPoints: ['2.9x Booked Calls', 'Live CRM Webhooks'],
  },
};

function hydrateSubService(item: SubService): SubService {
  const ba = SUBSERVICE_BEFORE_AFTER[item.slug];
  if (!ba) return item;
  return {
    ...item,
    heroImage: ba.afterImage,
    beforeAfter: ba,
  };
}

// Helper to look up subservice by slug with full megamenu + backward compatibility aliases
export function getSubServiceBySlug(slug: string): SubService | undefined {
  const direct = SUBSERVICES.find((s) => s.slug === slug);
  if (direct) return hydrateSubService(direct);

  const ALIAS_MAP: Record<string, string> = {
    // SEO aliases
    'keyword-taxonomy-mapping': 'on-page-seo',
    'high-intent-non-brand-capture': 'on-page-seo',
    'editorial-authority-pillars': 'on-page-seo',
    'competitive-gap-analysis': 'off-page-seo',
    'programmatic-seo-engines': 'off-page-seo',
    'local-3-pack-dominance': 'local-seo',
    'google-business-profile-optimization': 'local-seo',
    'multi-location-citation-sync': 'local-seo',
    'technical-seo-audits': 'technical-seo',
    'javascript-edge-rendering': 'technical-seo',
    'schema-architecture-json-ld': 'technical-seo',
    'core-web-vitals-speed': 'technical-seo',
    'generative-engine-optimization-geo': 'technical-seo',
    'structured-llmstxt-deployment': 'technical-seo',
    // PPC aliases (current megamenu + legacy)
    'campaign-strategy': 'campaign-strategy-funnel-alignment',
    'high-intent-search-campaigns': 'campaign-strategy-funnel-alignment',
    'performance-max-architecture': 'campaign-strategy-funnel-alignment',
    'ad-creative-copy': 'scroll-stopping-ad-creative-copy',
    'meta-ads-scaling': 'scroll-stopping-ad-creative-copy',
    'rapid-creative-hook-testing': 'scroll-stopping-ad-creative-copy',
    'iterative-ugc-ad-variations': 'scroll-stopping-ad-creative-copy',
    'tracking-pixel-capi': 'tracking-pixel-conversions-api',
    'first-party-server-side-attribution': 'tracking-pixel-conversions-api',
    'google-shopping-feed-optimization': 'tracking-pixel-conversions-api',
    'budget-scaling': 'budget-control-optimization-scaling',
    'bid-budget-optimization': 'budget-control-optimization-scaling',
    'negative-keyword-waste-pruning': 'budget-control-optimization-scaling',
    'cross-platform-omnichannel-retargeting': 'budget-control-optimization-scaling',
    // Social aliases (current megamenu + legacy)
    'account-management': 'account-profile-management',
    'content-planning': 'content-planning-platform-adaptation',
    'content-planning-adaptation': 'content-planning-platform-adaptation',
    'short-form-video-reels-tiktok': 'content-planning-platform-adaptation',
    'editorial-video-production': 'content-planning-platform-adaptation',
    'community-engagement': 'community-engagement-inbox-care',
    'community-engagement-inbox': 'community-engagement-inbox-care',
    'organic-instagram-community-growth': 'community-engagement-inbox-care',
    'active-community-management-inbox-nurturing': 'community-engagement-inbox-care',
    'performance-tracking-adjustments': 'performance-tracking-monthly-adjustments',
    'editorial-brand-voice-narrative-guidelines': 'performance-tracking-monthly-adjustments',
    'linkedin-b2b-thought-leadership-publishing': 'performance-tracking-monthly-adjustments',
    // Email aliases (current megamenu)
    'template-design-testing': 'template-design-conversion-testing',
    'platform-setup-deliverability': 'platform-setup-migration-list-growth',
    // Web aliases (current megamenu + legacy)
    'nextjs-15-applications': 'nextjs-react-applications',
    'headless-commerce-architecture': 'nextjs-react-applications',
    'shopify-plus-custom-storefronts': 'nextjs-react-applications',
    'landing-page-conversion-rate-optimization': 'conversion-rate-optimization',
    'multi-step-lead-funnels-quote-calculators': 'conversion-rate-optimization',
    'speed-edge-infrastructure': 'speed-sub-second-edge-infrastructure',
    'sub-second-global-edge-caching': 'speed-sub-second-edge-infrastructure',
    'core-web-vitals-100-engineering': 'speed-sub-second-edge-infrastructure',
    'custom-booking-funnels': 'custom-lead-booking-funnels',
    'custom-booking-scheduling-engines': 'custom-lead-booking-funnels',
    'crm-webhook-pipeline-integrations': 'custom-lead-booking-funnels',
  };

  const canonical = ALIAS_MAP[slug];
  if (canonical) {
    const matched = SUBSERVICES.find((s) => s.slug === canonical);
    if (matched) return hydrateSubService(matched);
  }

  return undefined;
}
