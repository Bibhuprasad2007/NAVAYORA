export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'Palette' | 'Code2' | 'ShoppingBag' | 'Rocket' | 'Layers' | 'RefreshCw';
}

export type ConceptCategory = 'all' | 'saas' | 'ecommerce' | 'business' | 'startup';

export interface ConceptProject {
  id: string;
  category: Exclude<ConceptCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  recommendedService: string;
  highlights: string[];
  scopeNote: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Sparkles' | 'Smartphone' | 'Gauge' | 'Users' | 'MessageSquare' | 'ShieldCheck';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

export interface PricingTier {
  id: 'starter' | 'professional' | 'custom';
  name: string;
  audience: string;
  description: string;
  featured?: boolean;
  defaultService: string;
  includes: string[];
}

export interface TestimonialSlot {
  id: string;
  label: string;
  quotePlaceholder: string;
  authorPlaceholder: string;
  roleCompanyPlaceholder: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    number: '01',
    title: 'Website Design',
    description: 'Beautiful, user-focused, modern website interfaces crafted to reflect your brand clarity and credibility.',
    deliverables: ['Custom Visual Systems', 'Responsive Art Direction', 'Brand-Aligned Typography'],
    iconName: 'Palette',
  },
  {
    id: 'website-development',
    number: '02',
    title: 'Website Development',
    description: 'Fast, responsive, scalable websites engineered with clean architecture and modern web standards.',
    deliverables: ['Production Frontend Code', 'SEO-Ready Semantics', 'Performance Optimization'],
    iconName: 'Code2',
  },
  {
    id: 'ecommerce-development',
    number: '03',
    title: 'E-commerce Development',
    description: 'Online stores designed to convert visitors into customers with frictionless browsing and checkout flows.',
    deliverables: ['Storefront Architecture', 'Product Discovery UX', 'Conversion Checkout Flows'],
    iconName: 'ShoppingBag',
  },
  {
    id: 'landing-page-design',
    number: '04',
    title: 'Landing Page Design',
    description: 'High-converting landing pages for products and campaigns structured around clear messaging and action.',
    deliverables: ['Campaign Storytelling', 'Focused CTA Hierarchy', 'Rapid Launch Readiness'],
    iconName: 'Rocket',
  },
  {
    id: 'ui-ux-design',
    number: '05',
    title: 'UI/UX Design',
    description: 'Intuitive digital experiences with thoughtful user journeys that simplify complex product workflows.',
    deliverables: ['Information Architecture', 'Interactive Prototypes', 'Design System Tokens'],
    iconName: 'Layers',
  },
  {
    id: 'website-redesign',
    number: '06',
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern digital experiences with improved speed, accessibility, and structure.',
    deliverables: ['UX & Content Audit', 'Modern Visual Overhaul', 'Clean Migration Strategy'],
    iconName: 'RefreshCw',
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'modern-saas-website',
    category: 'saas',
    categoryLabel: 'SaaS Interface',
    title: 'Modern SaaS Website',
    summary:
      'A dark-mode B2B analytics platform concept balancing dense telemetry dashboards with clear executive storytelling.',
    imagePath: '/src/assets/images/concept_saas_platform_1796885845445.jpg',
    imageAlt: 'Concept preview of a modern dark-mode SaaS analytics web interface',
    recommendedService: 'UI/UX Design',
    highlights: [
      'Modular dashboard architecture with clear hierarchy',
      'Product walkthrough flows built for trial conversion',
      'Accessible dark-surface contrast and crisp typography',
    ],
    scopeNote: 'Concept Project — Designed to showcase enterprise SaaS product presentation.',
  },
  {
    id: 'premium-ecommerce-store',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce',
    title: 'Premium E-commerce Store',
    summary:
      'An editorial online storefront concept built for design-forward consumer hardware with tactile product framing.',
    imagePath: '/src/assets/images/concept_ecommerce_store_1796885847848.jpg',
    imageAlt: 'Concept preview of a luxury minimalist e-commerce storefront',
    recommendedService: 'E-commerce Development',
    highlights: [
      'Editorial product grid with fast variant inspection',
      'Streamlined cart and checkout journey',
      'Mobile-first responsive catalog navigation',
    ],
    scopeNote: 'Concept Project — Designed to showcase modern direct-to-consumer retail craft.',
  },
  {
    id: 'creative-business-website',
    category: 'business',
    categoryLabel: 'Creative Business',
    title: 'Creative Business Website',
    summary:
      'An architectural studio and consulting concept pairing split-grid editorial pacing with crisp service clarity.',
    imagePath: '/src/assets/images/concept_creative_agency_1796885848870.jpg',
    imageAlt: 'Concept preview of an architectural creative business website',
    recommendedService: 'Website Design',
    highlights: [
      'Asymmetric editorial layout for studio storytelling',
      'Clear capability breakdown and project inquiry path',
      'Balanced monochrome and electric blue accent system',
    ],
    scopeNote: 'Concept Project — Designed to showcase service-based brand authority.',
  },
  {
    id: 'startup-landing-page',
    category: 'startup',
    categoryLabel: 'Startup Launch',
    title: 'Startup Landing Page',
    summary:
      'A product launch concept tailored for early-stage ventures aiming to communicate value quickly and capture leads.',
    imagePath: '/src/assets/images/concept_startup_launch_1796885847316.jpg',
    imageAlt: 'Concept preview of a modern startup launch landing page',
    recommendedService: 'Landing Page Design',
    highlights: [
      'Focused above-the-fold value proposition',
      'Interactive feature grid and structured social proof slots',
      'High-intent lead capture integrated seamlessly',
    ],
    scopeNote: 'Concept Project — Designed to showcase high-clarity startup launch architecture.',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'modern-creative-design',
    title: 'Modern & Creative Design',
    description: 'Intentional visual systems built from first principles—never recycled templates.',
    iconName: 'Sparkles',
  },
  {
    id: 'responsive-all-devices',
    title: 'Responsive Across All Devices',
    description: 'Precision layouts engineered for mobile, tablet, laptop, and wide desktop displays.',
    iconName: 'Smartphone',
  },
  {
    id: 'performance-focused',
    title: 'Performance-Focused Development',
    description: 'Lightweight code, optimized assets, and clean semantics for rapid page loads.',
    iconName: 'Gauge',
  },
  {
    id: 'user-centered',
    title: 'User-Centered Approach',
    description: 'Every navigation flow and interaction is shaped around real visitor comprehension.',
    iconName: 'Users',
  },
  {
    id: 'clear-communication',
    title: 'Clear Communication',
    description: 'Transparent milestones and responsive collaboration across India and US time zones.',
    iconName: 'MessageSquare',
  },
  {
    id: 'reliable-support',
    title: 'Reliable Support',
    description: 'Structured handoff, documentation, and post-launch maintenance when you need it.',
    iconName: 'ShieldCheck',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your goals and requirements.',
    outcome: 'Project brief, audience clarity & scope roadmap',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create a beautiful and user-friendly design.',
    outcome: 'Wireframes, visual system & interactive UI',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build a responsive and high-performance website.',
    outcome: 'Clean production codebase & cross-device QA',
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Test, optimize, and launch your website.',
    outcome: 'SEO checks, deployment & ongoing readiness',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For individuals and small businesses.',
    description:
      'A focused digital foundation designed to establish a credible online presence quickly and cleanly.',
    defaultService: 'Landing Page Design',
    includes: [
      'Custom responsive single-page or focused site',
      'Clean UI/UX aligned with your brand identity',
      'Core on-page SEO structure & metadata',
      'Validated contact or lead-capture form',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    audience: 'For growing businesses.',
    description:
      'Comprehensive multi-section or multi-page architecture engineered for conversion, brand depth, and scale.',
    featured: true,
    defaultService: 'Website Design',
    includes: [
      'Bespoke design system and interactive components',
      'Performance-optimized frontend architecture',
      'Tailored conversion funnels and content structure',
      'Cross-browser testing and launch optimization',
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    audience: 'For businesses with unique requirements.',
    description:
      'End-to-end design and engineering tailored for specialized web apps, e-commerce, or complex integrations.',
    defaultService: 'Website Development',
    includes: [
      'Custom e-commerce or web application workflows',
      'Bespoke UI/UX architecture and design tokens',
      'Third-party API and backend integration readiness',
      'Dedicated technical scoping and support plan',
    ],
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'placeholder-1',
    label: 'Client Testimonial Slot 01',
    quotePlaceholder:
      'Placeholder for verified client feedback highlighting design quality, clarity of process, and business impact once published.',
    authorPlaceholder: '[Client Name Placeholder]',
    roleCompanyPlaceholder: '[Role & Company Placeholder · India / USA]',
  },
  {
    id: 'placeholder-2',
    label: 'Client Testimonial Slot 02',
    quotePlaceholder:
      'Placeholder for verified client feedback detailing responsive execution, communication cadence, and website performance.',
    authorPlaceholder: '[Client Name Placeholder]',
    roleCompanyPlaceholder: '[Role & Company Placeholder · India / USA]',
  },
  {
    id: 'placeholder-3',
    label: 'Client Testimonial Slot 03',
    quotePlaceholder:
      'Placeholder for verified client feedback covering e-commerce or product launch collaboration and post-launch support.',
    authorPlaceholder: '[Client Name Placeholder]',
    roleCompanyPlaceholder: '[Role & Company Placeholder · India / USA]',
  },
];
