export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  badge?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  announcement?: {
    text: string;
    linkText: string;
    linkUrl: string;
  };
  links: {
    twitter: string;
    github: string;
    discord: string;
    linkedin: string;
  };
  mainNav: NavItem[];
  footerNav: {
    product: NavItem[];
    solutions: NavItem[];
    resources: NavItem[];
    company: NavItem[];
    legal: NavItem[];
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  highlight?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  ctaHref: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
