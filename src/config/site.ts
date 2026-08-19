import { SiteConfig, FeatureItem, PricingTier, FAQItem, StatItem, TestimonialItem } from "@/types";

export const siteConfig: SiteConfig = {
  name: "LaunchFlow",
  tagline: "The Modern Next.js Startup Template",
  description:
    "Launch your SaaS startup in days, not months. A production-ready Next.js 16 frontend template with Tailwind CSS v4, modern glass UI components, and clean architecture.",
  url: "https://launchflow.template",
  ogImage: "https://launchflow.template/og.png",
  announcement: {
    text: "🚀 LaunchFlow v2.0 is live with Next.js 16 & Tailwind v4!",
    linkText: "See what's new",
    linkUrl: "#features",
  },
  links: {
    twitter: "https://twitter.com/launchflow",
    github: "https://github.com/launchflow/startup-template",
    discord: "https://discord.gg/launchflow",
    linkedin: "https://linkedin.com/company/launchflow",
  },
  mainNav: [
    { title: "Features", href: "#features" },
    { title: "How It Works", href: "#how-it-works" },
    { title: "Pricing", href: "#pricing" },
    { title: "Dashboard", href: "/dashboard" },
    { title: "FAQ", href: "#faq" },
  ],
  footerNav: {
    product: [
      { title: "Features", href: "#features" },
      { title: "Pricing", href: "#pricing" },
      { title: "Changelog", href: "/changelog" },
      { title: "Documentation", href: "/docs" },
    ],
    solutions: [
      { title: "SaaS Startups", href: "#" },
      { title: "Indie Hackers", href: "#" },
      { title: "Agencies", href: "#" },
      { title: "Enterprise", href: "#" },
    ],
    resources: [
      { title: "Community", href: "#" },
      { title: "Blog", href: "/blog" },
      { title: "Guides", href: "/guides" },
      { title: "System Status", href: "#" },
    ],
    company: [
      { title: "About Us", href: "/about" },
      { title: "Careers", href: "/careers", badge: "Hiring" },
      { title: "Contact", href: "/contact" },
      { title: "Partners", href: "/partners" },
    ],
    legal: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Security", href: "/security" },
      { title: "Cookie Settings", href: "/cookies" },
    ],
  },
};

export const featuresData: FeatureItem[] = [
  {
    id: "nextjs-16",
    title: "Next.js 16 App Router",
    description: "Built on the latest Next.js 16 with React 19, Server Components, and optimized streaming performance.",
    iconName: "Zap",
    badge: "Fast",
    highlight: true,
  },
  {
    id: "tailwind-v4",
    title: "Tailwind CSS v4 & Base UI",
    description: "Styled with Tailwind CSS v4 and modern glassmorphism design tokens for stunning light/dark aesthetics.",
    iconName: "Palette",
  },
  {
    id: "clean-arch",
    title: "Clean Modular Architecture",
    description: "Separated concerns into `config/`, `components/`, `types/`, and `hooks/` for effortless scalability.",
    iconName: "Layers",
  },
  {
    id: "seo-optimized",
    title: "SEO & Social Open Graph",
    description: "Pre-configured meta tags, structured JSON-LD schemas, and dynamic OG image generation ready.",
    iconName: "Search",
  },
  {
    id: "auth-ready",
    title: "Auth & Dashboard Ready",
    description: "Pre-designed authentication route group templates (Login, Register, Reset) and dashboard wireframes.",
    iconName: "ShieldCheck",
  },
  {
    id: "responsive",
    title: "100% Mobile Responsive",
    description: "Thoughtfully crafted touch-friendly navigation, mobile drawer menu, and fluid container grid layouts.",
    iconName: "Smartphone",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter Kit",
    priceMonthly: 0,
    priceYearly: 0,
    description: "Perfect for indie hackers and solo developers exploring new ideas.",
    features: [
      "Full Next.js 16 Frontend Codebase",
      "Tailwind v4 Glassmorphism Components",
      "Responsive Header & Footer",
      "Basic SEO Metadata",
      "Community Discord Support",
    ],
    ctaText: "Get Started Free",
    ctaHref: "#",
  },
  {
    id: "pro",
    name: "Startup Pro",
    priceMonthly: 49,
    priceYearly: 39,
    description: "Everything you need to launch a production-ready SaaS application.",
    features: [
      "Everything in Starter Kit",
      "Auth Screens (Login / Register)",
      "Dashboard Layout Template",
      "Stripe Subscription Ready UI",
      "Priority Email & GitHub Support",
      "Lifetime Updates",
    ],
    popular: true,
    ctaText: "Launch Your Startup",
    ctaHref: "#",
  },
  {
    id: "enterprise",
    name: "Scale / Enterprise",
    priceMonthly: 199,
    priceYearly: 159,
    description: "For established teams requiring custom branding and dedicated setup.",
    features: [
      "Everything in Startup Pro",
      "Custom Design System Integration",
      "Multi-tenant Architecture Template",
      "Dedicated Slack Channel",
      "1-on-1 Code Review & Onboarding",
    ],
    ctaText: "Contact Sales",
    ctaHref: "#",
  },
];

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "What technology stack does this template use?",
    answer: "This template is built using Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React Icons, and Base UI / Shadcn design patterns.",
  },
  {
    id: "faq-2",
    question: "How easy is it to customize the branding?",
    answer: "Extremely easy! All site metadata, logo text, navigation items, feature cards, and pricing plans are defined in `src/config/site.ts`. Updating this single file rebrands your entire website.",
  },
  {
    id: "faq-3",
    question: "Is this template suitable for commercial SaaS projects?",
    answer: "Yes, 100%! The codebase follows standard industry practices and modern design patterns so you can deploy your commercial SaaS or startup landing page immediately.",
  },
  {
    id: "faq-4",
    question: "How do I deploy this project to Vercel or Netlify?",
    answer: "You can push your repository to GitHub and connect it directly to Vercel, Netlify, or Cloudflare Pages with zero configuration required.",
  },
  {
    id: "faq-5",
    question: "Does it support Dark Mode out of the box?",
    answer: "Yes, the design system uses Tailwind CSS v4 variable-driven styling and glassmorphism elements tailored for both light and dark backgrounds.",
  },
];

export const statsData: StatItem[] = [
  { value: "10x", label: "Faster Development", description: "Save 100+ hours of setup time" },
  { value: "99.9%", label: "Lighthouse Score", description: "Optimized for web vitals" },
  { value: "2,500+", label: "Founders & Devs", description: "Trust this template structure" },
  { value: "<100ms", label: "Fast Page Load", description: "Server components powered" },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "1",
    quote: "This template saved us 3 weeks of initial setup. We launched our SaaS MVP in just 4 days!",
    author: "Alex Rivera",
    role: "Founder & CEO",
    company: "DataPulse AI",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    quote: "The folder structure and site.ts configuration pattern are clean and developer-friendly.",
    author: "Sophia Chen",
    role: "Lead Architect",
    company: "CloudScale",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    quote: "The header, banner, and responsive mobile menu look like a million-dollar startup product right out of the box.",
    author: "Marcus Vance",
    role: "Indie Hacker",
    company: "ShipFast Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
];
