import { App, Category, CategoryId, Suite, SuiteId } from '@/types';

// =============================================================================
// SUITES - Top-level product organization
// =============================================================================

export const suites: Suite[] = [
  {
    id: 'family-os',
    name: 'Family OS',
    tagline: 'Your Family\'s Digital Command Center',
    description: 'A suite of AI-powered tools designed for busy families — meal planning, homeschool management, household organization, and family finances all working together.',
    icon: '🏠',
    accentColor: 'blue',
    targetAudience: 'Families with children, homeschoolers, busy parents',
    order: 1,
    legacyCategory: 'apps-tools',
  },
  {
    id: 'business-stack',
    name: 'Small Business Stack',
    tagline: 'Run Your Business, Not Your Software',
    description: 'Affordable, AI-enhanced tools for solopreneurs and small business owners — from bookkeeping to phone systems, at a fraction of enterprise pricing.',
    icon: '💼',
    accentColor: 'amber',
    targetAudience: 'Solopreneurs, freelancers, small business owners',
    order: 2,
    legacyCategory: 'apps-tools',
  },
  {
    id: 'local-texas',
    name: 'Local Texas',
    tagline: 'Serving the Boerne Community',
    description: 'Local businesses and platforms strengthening the Texas Hill Country community through reliable service and trusted connections.',
    icon: '📍',
    accentColor: 'emerald',
    targetAudience: 'Boerne, TX residents and local businesses',
    order: 3,
    legacyCategory: 'local-services',
  },
  {
    id: 'creative-brands',
    name: 'Creative Brands',
    tagline: 'Handmade Heart, Automated Hustle',
    description: 'E-commerce brands combining authentic creativity with smart automation — from handcrafted home decor to plant wellness.',
    icon: '🎨',
    accentColor: 'purple',
    targetAudience: 'Home decor enthusiasts, plant parents, conscious consumers',
    order: 4,
    legacyCategory: 'ecommerce',
  },
  {
    id: 'mission-driven',
    name: 'Mission-Driven',
    tagline: 'Technology with Heart',
    description: 'Meaningful projects that give back and support causes we believe in — using technology to make a difference.',
    icon: '💜',
    accentColor: 'rose',
    targetAudience: 'Families experiencing loss, community supporters',
    order: 5,
    legacyCategory: 'nonprofit',
  },
];

// =============================================================================
// LEGACY CATEGORIES - Backward compatibility with existing UI
// =============================================================================

export const categories: Category[] = [
  {
    id: 'local-services',
    name: 'Local Services',
    tagline: 'Serving the Boerne, Texas Community',
    description: 'Local businesses and services strengthening our Texas Hill Country community.',
    icon: '📍',
    accentColor: 'emerald',
    order: 1,
  },
  {
    id: 'apps-tools',
    name: 'Apps & Tools',
    tagline: 'Smart Solutions for Everyday Life',
    description: 'AI-powered applications designed to simplify daily tasks and boost productivity.',
    icon: '🛠️',
    accentColor: 'blue',
    order: 2,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    tagline: 'Digital Storefronts & Marketplaces',
    description: 'Online businesses leveraging automation and AI for scalable growth.',
    icon: '🛍️',
    accentColor: 'purple',
    order: 3,
  },
  {
    id: 'nonprofit',
    name: 'Non-Profit',
    tagline: 'Technology with Heart',
    description: 'Meaningful projects that give back and support causes we believe in.',
    icon: '💜',
    accentColor: 'rose',
    order: 4,
  },
];

// =============================================================================
// APPS - Now organized by suite with sub-product relationships
// =============================================================================

export const apps: App[] = [
  // ---------------------------------------------------------------------------
  // FAMILY OS SUITE
  // ---------------------------------------------------------------------------
  {
    id: 'home-management',
    name: 'Home Management Hub',
    tagline: "Your Family's Digital Command Center",
    status: 'development',
    suite: 'family-os',
    category: 'apps-tools',
    isUmbrella: true,
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$15-25/mo',
    problem: 'Managing a large family means juggling chores, meals, school, and daily chaos across multiple systems — parents waste hours on logistics instead of enjoying their kids.',
    features: [
      'Kid portals with age-appropriate dashboards, daily tasks, and gamified rewards',
      'Meal planning with pantry tracking — know what you have, get smart dinner suggestions',
      'AI kitchen assistant for hands-free cooking guidance and recipe help',
      'Smart shopping lists organized by store section with receipt scanning',
      'Full homeschool suite — curriculum planning, progress tracking, transcript generation',
      'Public school email parser — AI extracts action items from school communications',
      'FlyLady-inspired zone cleaning and household maintenance scheduling',
      'Family calendar with chore assignments, meal plans, and school deadlines unified',
      'Parent dashboard with whole-family overview and weekly reports'
    ],
    description: 'Every section of your home management binder — meals, school, chores, maintenance — unified in one AI-powered app. Built and battle-tested by a family of 8 in the Texas Hill Country.',
    visible: true
  },
  {
    id: 'pantrypal-pro',
    name: 'PantryPal Pro',
    tagline: 'Your AI Kitchen Companion',
    status: 'development',
    suite: 'family-os',
    category: 'apps-tools',
    parentApp: 'home-management',
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$5-9/mo',
    url: 'https://pantrypalpro.com',
    problem: 'Families waste food and money because they don\'t know what\'s in their pantry or how to meal plan effectively. The daily stress of "what\'s for dinner?" affects millions of households.',
    features: [
      'Chester AI Butler — conversational voice assistant for hands-free cooking guidance',
      'Card-based onboarding — visual preference collection in under 5 minutes',
      'Smart meal suggestions based on what\'s actually in your pantry',
      'OCR receipt scanning to auto-update pantry inventory',
      'Family profiles with different dietary needs per member',
      'Smart shopping lists organized by store section'
    ],
    description: 'Smart meal planning that knows what\'s in your pantry, respects your family\'s preferences, and guides you through cooking with Chester, your AI butler.',
    visible: false
  },
  {
    id: 'homeschool-resources',
    name: 'Homeschool Suite',
    tagline: 'Curriculum planning and resource management for homeschool families',
    status: 'planning',
    suite: 'family-os',
    category: 'apps-tools',
    parentApp: 'home-management',
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$8-12/mo',
    problem: 'Homeschool parents spend countless hours searching for curriculum, organizing resources, and tracking educational progress across multiple children and subjects',
    features: [
      'Curriculum discovery with community reviews',
      'Multi-child lesson planning and scheduling',
      'Progress tracking and transcript generation',
      'Digital resource library organization',
      'State compliance requirement tracking',
      'Community curriculum sharing'
    ],
    description: 'A comprehensive platform helping homeschool families discover curricula, plan lessons, and track educational progress across all their children.',
    visible: false
  },

  // ---------------------------------------------------------------------------
  // SMALL BUSINESS STACK SUITE
  // ---------------------------------------------------------------------------
  {
    id: 'moe-money',
    name: 'MoeMoney4U',
    tagline: 'Your Money, Your Businesses, One Brain',
    status: 'development',
    suite: 'business-stack',
    category: 'apps-tools',
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$5-15/mo',
    problem: 'Small business owners and side-hustle entrepreneurs are stuck choosing between tools that are too complex, too expensive, or too limited — and nobody combines personal and business finance with AI-powered receipt processing.',
    features: [
      'AI Chat Widget with 4 modes — receipt processing, calendar, budget analysis, general finance',
      'Receipt-to-ledger workflow — upload photo, AI extracts data, human approves, done',
      'Combined personal + business finance in one app',
      'General ledger with pending approval workflow',
      'Plaid bank account integration for auto-import',
      'Budget planning and bills management',
      '10x cheaper than QuickBooks ($5-15/month vs $30-80)'
    ],
    description: 'AI-powered finance that handles personal budgets AND business bookkeeping in one app — upload receipts, get instant insights, and stop dreading tax season.',
    visible: true
  },
  {
    id: 'phone-app',
    name: 'AI Phone System',
    tagline: 'One Phone. Every Business Line.',
    status: 'development',
    suite: 'business-stack',
    category: 'apps-tools',
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$10-20/mo',
    problem: 'Small business owners managing multiple brands pay $15-25+/line/month for basic phone features while missing calls that could be revenue. No tool combines multi-brand switching with AI reception.',
    features: [
      'Instant brand switching — know which business is being called',
      'AI receptionist answers when you can\'t with the right greeting',
      'Voicemail transcription with smart summaries',
      'Appointment booking directly to your calendar',
      'FAQ auto-responder for common questions',
      'Unified dashboard for all calls, texts, voicemails'
    ],
    description: 'Replace OpenPhone at a fraction of the cost. One unified system where you switch between business identities instantly while AI handles the calls you can\'t answer.',
    visible: false
  },

  // ---------------------------------------------------------------------------
  // LOCAL TEXAS SUITE
  // ---------------------------------------------------------------------------
  {
    id: 'triton-handyman',
    name: 'Triton Handyman',
    tagline: "Boerne's Most Trusted Handyman",
    status: 'live',
    suite: 'local-texas',
    category: 'local-services',
    canStandalone: true,
    revenueModel: 'service',
    url: 'https://tritonhandyman.com',
    problem: 'Homeowners in Boerne struggle to find reliable, trustworthy handyman help. The market is full of no-shows, poor communicators, and contractors who compete solely on price rather than quality.',
    features: [
      'Verified, insured, locally owned and operated',
      'Transparent pricing with no hidden fees',
      'Professional communication at every step',
      'Custom-built website with AI-powered admin panel',
      '1-year workmanship warranty on all jobs',
      'From small repairs to full bathroom remodels'
    ],
    description: 'Professional handyman services bringing quality craftsmanship and reliability to the Boerne, Texas community. 2+ years serving local families with excellence in every detail.',
    visible: true
  },
  {
    id: 'boernes-handy-hub',
    name: "Boerne's Handy Hub",
    tagline: 'The trusted local service directory for Boerne, Texas',
    status: 'live',
    suite: 'local-texas',
    category: 'local-services',
    canStandalone: true,
    revenueModel: 'subscription',
    priceRange: '$0-49/mo',
    url: 'https://boerneshandyhub.com',
    problem: 'Small towns like Boerne lack a centralized, trustworthy platform for local services. Residents rely on Facebook groups and word-of-mouth, which is inconsistent and unverified.',
    features: [
      'Verified local listings with W-9 confirmation',
      'Clean category-based navigation',
      'Tiered provider plans with escalating visibility',
      'Automated intake and approval workflows',
      'Community reviews and "Neighborhood Favorite" badges',
      'Future: AI-powered project cost calculator'
    ],
    description: 'The only local service directory where every provider is verified to live or operate in Boerne. No spam, no guesswork — just trusted local help.',
    visible: true
  },

  // ---------------------------------------------------------------------------
  // CREATIVE BRANDS SUITE
  // ---------------------------------------------------------------------------
  {
    id: 'grit-collective',
    name: 'Grit Collective',
    tagline: 'Handmade Heart, Automated Hustle',
    status: 'live',
    suite: 'creative-brands',
    category: 'ecommerce',
    canStandalone: true,
    revenueModel: 'one-time',
    url: 'https://gritcollectiveco.com',
    problem: 'Small creative businesses struggle to manage product design, fulfillment, and social media across multiple platforms while staying true to their craft.',
    features: [
      'Handcrafted concrete vessels and coconut-soy candles',
      'Print-on-demand wall art across 9+ curated collections',
      'Shopify + Printful integration for zero-inventory fulfillment',
      'n8n automated social media posting',
      'Digital printables and planners (100% margin)',
      'SEO-optimized collections and blog content'
    ],
    description: 'Family-crafted home decor and curated art collections, powered by smart automation. Born from resilience, built by a family of 8 in the Texas Hill Country.',
    visible: true,
    featured: true
  },
  {
    id: 'mermaid-jungle',
    name: 'Mermaid in the Jungle',
    tagline: 'Where Plant Rescue Meets Soul Care',
    status: 'planning',
    suite: 'creative-brands',
    category: 'ecommerce',
    canStandalone: true,
    revenueModel: 'one-time',
    url: 'https://mermaidinthejungle.com',
    problem: 'Plant parents are struggling silently — staring at droopy, crispy-leafed plants wondering if they\'ve killed yet another one. Beyond that, they\'re looking for something that makes them feel grounded, but no trusted guide combines real plant expertise with warmth, humor, and healing energy.',
    features: [
      'Blog blending plant care guides with personal storytelling and wellness rituals',
      'Digital products — journaling printables, care guides, mini courses',
      'Social content across Instagram, TikTok, Pinterest, YouTube',
      'Future: Plant inventory app with care scheduling and smart reminders',
      'Community marketplace for local plant trading and selling',
      'Brand strategy services using Lola\'s Q&A methodology'
    ],
    description: 'A whimsical digital sanctuary where plant care meets soul care — helping overwhelmed plant parents grow (inside and out) through honest guides, soulful storytelling, and a little mermaid mischief.',
    visible: false
  },

  // ---------------------------------------------------------------------------
  // MISSION-DRIVEN SUITE
  // ---------------------------------------------------------------------------
  {
    id: 'faith-marie-foundation',
    name: 'Faith Marie Foundation',
    tagline: 'Honoring tiny lives, supporting grieving families',
    status: 'live',
    suite: 'mission-driven',
    category: 'nonprofit',
    canStandalone: true,
    revenueModel: 'donation',
    url: 'https://faithmarie.org',
    problem: 'Families experiencing infant loss often feel isolated and lack resources for healing, while their babies\' brief lives go unrecognized by society',
    features: [
      'Memorial website creation for angel babies',
      'Grief support resources and counseling connections',
      'Care packages for families in NICU',
      'Annual remembrance events and ceremonies',
      'Pediatric patient awareness campaigns',
      'Support groups for bereaved parents',
      'Educational resources for healthcare providers'
    ],
    description: 'A non-profit foundation dedicated to raising awareness for pediatric patients and supporting families through infant loss, ensuring every precious life is remembered and celebrated.',
    visible: true,
    isNonProfit: true,
    featured: true
  },
];

// =============================================================================
// HELPER FUNCTIONS - Suite-based queries
// =============================================================================

// Get all suites sorted by order
export function getSortedSuites(): Suite[] {
  return [...suites].sort((a, b) => a.order - b.order);
}

// Get suite by ID
export function getSuiteById(id: SuiteId): Suite | undefined {
  return suites.find(suite => suite.id === id);
}

// Get all apps in a suite (visible only by default)
export function getAppsBySuite(suiteId: SuiteId, includeHidden = false): App[] {
  return apps.filter(app =>
    app.suite === suiteId &&
    (includeHidden || app.visible !== false)
  );
}

// Get apps grouped by suite
export function getAppsBySuiteMap(includeHidden = false): Map<SuiteId, App[]> {
  const grouped = new Map<SuiteId, App[]>();

  suites.forEach(suite => {
    grouped.set(suite.id, getAppsBySuite(suite.id, includeHidden));
  });

  return grouped;
}

// Get umbrella apps (platform products with sub-products)
export function getUmbrellaApps(): App[] {
  return apps.filter(app => app.isUmbrella === true);
}

// Get sub-products for an umbrella app
export function getSubProducts(parentAppId: string, includeHidden = false): App[] {
  return apps.filter(app =>
    app.parentApp === parentAppId &&
    (includeHidden || app.visible !== false)
  );
}

// Get standalone apps (can be sold separately)
export function getStandaloneApps(includeHidden = false): App[] {
  return apps.filter(app =>
    app.canStandalone === true &&
    (includeHidden || app.visible !== false)
  );
}

// =============================================================================
// LEGACY HELPER FUNCTIONS - Backward compatibility
// =============================================================================

// Get apps by legacy category (for existing CategorySection component)
export function getAppsByCategory(): Map<CategoryId, App[]> {
  const grouped = new Map<CategoryId, App[]>();

  categories.forEach(cat => {
    grouped.set(cat.id, apps.filter(app => app.category === cat.id && app.visible !== false));
  });

  return grouped;
}

export function getCategoryById(id: CategoryId): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getSortedCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

// Map suite to its primary accent color class
export function getSuiteColorClasses(suiteId: SuiteId): { bg: string; border: string; text: string } {
  const suite = getSuiteById(suiteId);
  const color = suite?.accentColor || 'blue';

  return {
    bg: `bg-${color}-50`,
    border: `border-${color}-200`,
    text: `text-${color}-700`,
  };
}

// Get revenue model display text
export function getRevenueModelLabel(model: App['revenueModel']): string {
  const labels: Record<App['revenueModel'], string> = {
    subscription: 'Subscription',
    'one-time': 'One-time Purchase',
    service: 'Service-based',
    free: 'Free',
    donation: 'Donation-based',
  };
  return labels[model];
}
