import { App, Category, CategoryId } from '@/types';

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

export const apps: App[] = [
  // NON-PROFIT
  {
    id: 'faith-marie-foundation',
    name: 'Faith Marie Foundation',
    tagline: 'Honoring tiny lives, supporting grieving families',
    status: 'live',
    category: 'nonprofit',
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

  // LOCAL SERVICES
  {
    id: 'triton-handyman',
    name: 'Triton Handyman',
    tagline: "Boerne's Most Trusted Handyman",
    status: 'live',
    category: 'local-services',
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
    category: 'local-services',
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

  // APPS & TOOLS
  {
    id: 'pantrypal-pro',
    name: 'PantryPal Pro',
    tagline: 'Your AI Kitchen Companion',
    status: 'development',
    category: 'apps-tools',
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
    visible: true
  },
  {
    id: 'phone-app',
    name: 'AI Phone System',
    tagline: 'One Phone. Every Business Line.',
    status: 'development',
    category: 'apps-tools',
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
    visible: true
  },
  {
    id: 'home-management',
    name: 'Home Management Hub',
    tagline: "Your Family's Digital Command Center",
    status: 'development',
    category: 'apps-tools',
    problem: 'Managing a large family means juggling chores, routines, school communications, and daily tasks — parents spend all their energy reminding and nagging instead of enjoying their kids.',
    features: [
      'Kid portals with age-appropriate dashboards and daily tasks',
      'Gamification system — points, streaks, rewards for screen time and allowance',
      'Homeschool curriculum builder with progress tracking',
      'Public school email parser — AI extracts action items automatically',
      'FlyLady-inspired zone cleaning and routine automation',
      'Parent dashboard with whole-family overview'
    ],
    description: 'Every section of your home management binder, powered by AI. Chores, school, meals, maintenance — all connected, all gamified. Built and tested by a family of 8.',
    visible: true
  },
  {
    id: 'homeschool-resources',
    name: 'Homeschool Resources',
    tagline: 'Curriculum planning and resource management for homeschool families',
    status: 'planning',
    category: 'apps-tools',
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
    visible: true
  },

  // E-COMMERCE
  {
    id: 'grit-collective',
    name: 'Grit Collective',
    tagline: 'Handmade Heart, Automated Hustle',
    status: 'live',
    category: 'ecommerce',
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
    tagline: 'Plant inventory and trading platform',
    status: 'planning',
    category: 'ecommerce',
    problem: 'Plant enthusiasts need better tools to organize their collections and sell plants locally',
    features: [
      'Plant inventory management',
      'Care scheduling and reminders',
      'Local plant sales platform',
      'Plant health tracking',
      'Community plant trading',
      'Plant identification with AI'
    ],
    description: 'Specialized platform for plant enthusiasts to manage collections, track care, and connect with local plant communities.',
    visible: true
  },
];

// Helper functions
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
