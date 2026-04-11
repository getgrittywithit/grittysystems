// Suite-based organization for micro-SaaS portfolio
export type SuiteId = 'family-os' | 'business-stack' | 'local-texas' | 'creative-brands' | 'mission-driven';

// Legacy category support (maps to suites)
export type CategoryId = 'local-services' | 'apps-tools' | 'ecommerce' | 'nonprofit';

export interface Suite {
  id: SuiteId;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: 'emerald' | 'blue' | 'purple' | 'rose' | 'amber';
  targetAudience: string;
  order: number;
  // Maps to legacy category for backward compatibility
  legacyCategory?: CategoryId;
}

// Legacy category interface (for backward compatibility)
export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: 'emerald' | 'blue' | 'purple' | 'rose';
  order: number;
}

export type RevenueModel = 'subscription' | 'one-time' | 'service' | 'free' | 'donation';

export interface App {
  id: string;
  name: string;
  tagline: string;
  status: 'live' | 'development' | 'planning' | 'backburner';

  // New suite-based organization
  suite: SuiteId;
  parentApp?: string;          // ID of parent app (for sub-products)
  isUmbrella?: boolean;        // Is this a "platform" product with sub-products?
  canStandalone: boolean;      // Can be sold/used separately from parent

  // Revenue & pricing
  revenueModel: RevenueModel;
  priceRange?: string;         // e.g., "$5-15/mo", "Free", "$299 one-time"

  // Legacy category support (computed from suite)
  category: CategoryId;

  // Existing fields
  problem: string;
  features: string[];
  url?: string;
  description: string;
  visible?: boolean;
  isNonProfit?: boolean;
  featured?: boolean;
}

export interface Comment {
  id: string;
  email: string;
  name: string;
  appId?: string;
  content: string;
  rating?: number;
  approved: boolean;
  createdAt: Date;
}

export interface Contact {
  id: string;
  email: string;
  name: string;
  type: 'beta' | 'partner' | 'press' | 'general' | 'investor';
  message: string;
  subscribed: boolean;
  preferences: string[];
  createdAt: Date;
}
