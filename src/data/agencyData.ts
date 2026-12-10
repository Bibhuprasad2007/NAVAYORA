export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'Palette' | 'Code2' | 'ShoppingBag' | 'Rocket' | 'Layers' | 'RefreshCw';
}

export type ConceptCategory =
  | 'all'
  | 'luxury'
  | 'saas'
  | 'ecommerce'
  | 'realestate'
  | 'startup'
  | 'restaurant'
  | 'business'
  | 'fintech'
  | 'travel'
  | 'portfolio';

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
  priceDisplay: string;
  priceSubtext: string;
  badge?: string;
  featured?: boolean;
  defaultService: string;
  ctaLabel: string;
  includes: string[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAVBAR_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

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
    id: 'luxury-business-website',
    category: 'luxury',
    categoryLabel: 'Luxury Brand',
    title: 'Aeterna Bespoke Horology',
    summary:
      'A high-contrast black and brushed-gold digital flagship concept showcasing bespoke Swiss-inspired craftsmanship and private commissioning.',
    imagePath: '/src/assets/images/concept_luxury_business_1796920599769.jpg',
    imageAlt: 'Concept preview of a black and gold luxury horology website',
    recommendedService: 'Website Design',
    highlights: [
      'Editorial serif typography paired with gold precision accents',
      'Signature timepiece showcase with bespoke commission flow',
      'Balanced negative space for an elevated collector experience',
    ],
    scopeNote: 'Concept Project — Designed to demonstrate luxury brand digital storytelling.',
  },
  {
    id: 'modern-saas-website',
    category: 'saas',
    categoryLabel: 'SaaS Platform',
    title: 'Quantum Cloud Analytics',
    summary:
      'A dark-mode B2B analytics platform concept balancing dense telemetry visualizations with crisp executive product storytelling.',
    imagePath: '/src/assets/images/concept_saas_platform_1796885845445.jpg',
    imageAlt: 'Concept preview of a modern dark-mode SaaS analytics web interface',
    recommendedService: 'UI/UX Design',
    highlights: [
      'Modular dashboard architecture with clear metric hierarchy',
      'Regional analytics breakdowns and conversion trend charts',
      'Accessible dark-surface contrast and sharp UI typography',
    ],
    scopeNote: 'Concept Project — Designed to showcase enterprise SaaS product presentation.',
  },
  {
    id: 'premium-ecommerce-store',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce',
    title: 'Axis Architectural Hardware',
    summary:
      'An editorial online storefront concept built for design-forward architectural fixtures with tactile finish selection and streamlined bag flows.',
    imagePath: '/src/assets/images/concept_ecommerce_store_1796885847848.jpg',
    imageAlt: 'Concept preview of a luxury minimalist e-commerce storefront',
    recommendedService: 'E-commerce Development',
    highlights: [
      'Editorial product grid with instant finish swatch preview',
      'Streamlined add-to-bag and catalog filtering journey',
      'Mobile-first responsive product merchandising layout',
    ],
    scopeNote: 'Concept Project — Designed to showcase modern direct-to-consumer retail craft.',
  },
  {
    id: 'real-estate-portal',
    category: 'realestate',
    categoryLabel: 'Real Estate',
    title: 'Aurora Estates Residences',
    summary:
      'An architectural luxury real estate portal concept featuring twilight property photography, instant search filters, and curated villa listings.',
    imagePath: '/src/assets/images/concept_real_estate_1796920600253.jpg',
    imageAlt: 'Concept preview of a modern luxury real estate listing website',
    recommendedService: 'Website Development',
    highlights: [
      'Integrated property search bar with location and price filters',
      'High-impact architectural hero with listing spec cards',
      'Clean inquiry routing for private residence viewings',
    ],
    scopeNote: 'Concept Project — Designed to showcase premium property discovery UX.',
  },
  {
    id: 'startup-landing-page',
    category: 'startup',
    categoryLabel: 'Tech Startup',
    title: 'Nova Workflow Platform',
    summary:
      'A product launch website concept tailored for high-growth tech startups communicating workflow automation value and capturing waitlist demand.',
    imagePath: '/src/assets/images/concept_startup_launch_1796885847316.jpg',
    imageAlt: 'Concept preview of a futuristic technology startup landing page',
    recommendedService: 'Landing Page Design',
    highlights: [
      'Focused above-the-fold value proposition and launch CTA',
      'Purple-to-blue glowing capability cards and feature grid',
      'High-intent early access capture integrated seamlessly',
    ],
    scopeNote: 'Concept Project — Designed to showcase high-clarity startup launch architecture.',
  },
  {
    id: 'fine-dining-restaurant',
    category: 'restaurant',
    categoryLabel: 'Fine Dining',
    title: 'Aurora Gastronomy & Dining',
    summary:
      'An atmospheric fine-dining restaurant concept uniting moody culinary photography, seasonal tasting menus, and direct table reservations.',
    imagePath: '/src/assets/images/concept_restaurant_dining_1796920601433.jpg',
    imageAlt: 'Concept preview of an upscale fine-dining restaurant website',
    recommendedService: 'Website Design',
    highlights: [
      'Integrated date, time, and party size reservation widget',
      'Curated tasting menu presentation with course breakdowns',
      'Warm amber accents tuned for editorial hospitality pacing',
    ],
    scopeNote: 'Concept Project — Designed to showcase culinary storytelling and reservation UX.',
  },
  {
    id: 'creative-business-website',
    category: 'business',
    categoryLabel: 'Creative Agency',
    title: 'Studio Nexus Editorial',
    summary:
      'An architectural creative agency concept pairing monochrome editorial photography with bold Swiss grid structure and electric-blue accents.',
    imagePath: '/src/assets/images/concept_creative_agency_1796885848870.jpg',
    imageAlt: 'Concept preview of an architectural creative agency website',
    recommendedService: 'Website Redesign',
    highlights: [
      'Asymmetric editorial grid for bold studio storytelling',
      'Crisp capability breakdown and structured campaign previews',
      'Monochrome art direction with sharp blue focal typography',
    ],
    scopeNote: 'Concept Project — Designed to showcase creative studio authority.',
  },
  {
    id: 'fintech-wealth-dashboard',
    category: 'fintech',
    categoryLabel: 'Fintech',
    title: 'Aether Wealth Interface',
    summary:
      'An institutional dark-mode wealth management concept presenting real-time portfolio curves, virtual card controls, and transfer ledgers.',
    imagePath: '/src/assets/images/concept_fintech_dashboard_1796920601893.jpg',
    imageAlt: 'Concept preview of a dark-mode fintech banking and wealth dashboard',
    recommendedService: 'UI/UX Design',
    highlights: [
      'High-legibility net worth KPIs and time-series growth chart',
      'Virtual titanium card controls and transfer activity feed',
      'Tabular financial alignment engineered for rapid scanning',
    ],
    scopeNote: 'Concept Project — Designed to showcase precision financial software design.',
  },
  {
    id: 'travel-tourism-platform',
    category: 'travel',
    categoryLabel: 'Travel & Tourism',
    title: 'Terra Nova Coastal Escapes',
    summary:
      'A curated luxury travel booking concept showcasing Mediterranean destinations, trip search controls, and boutique coastal villa stays.',
    imagePath: '/src/assets/images/concept_travel_tourism_1796920602519.jpg',
    imageAlt: 'Concept preview of a luxury coastal travel and tourism booking website',
    recommendedService: 'Website Development',
    highlights: [
      'Full-bleed destination hero paired with clean search pill',
      'Boutique villa cards with transparent nightly rate clarity',
      'Effortless multi-destination itinerary browsing flow',
    ],
    scopeNote: 'Concept Project — Designed to showcase aspirational travel booking UX.',
  },
  {
    id: 'personal-portfolio-showcase',
    category: 'portfolio',
    categoryLabel: 'Personal Portfolio',
    title: 'Arthur Chen Design Monograph',
    summary:
      'A minimalist personal portfolio concept built around architectural Swiss typography, monochrome portraiture, and numbered case studies.',
    imagePath: '/src/assets/images/concept_personal_portfolio_1796920601956.jpg',
    imageAlt: 'Concept preview of a minimalist product designer personal portfolio website',
    recommendedService: 'Website Design',
    highlights: [
      'Clean numbered 01–04 selected works showcase grid',
      'Minimalist top navigation with immediate contact path',
      'High-contrast dark canvas spotlighting product work',
    ],
    scopeNote: 'Concept Project — Designed to showcase executive personal brand positioning.',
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
    name: 'Starter Package',
    audience: 'For individuals, personal brands and small businesses.',
    priceDisplay: 'Get a Custom Quote',
    priceSubtext: 'Pricing depends on project requirements',
    defaultService: 'Website Design',
    ctaLabel: 'Get Started',
    includes: [
      'Professional website design',
      'Up to 5 pages',
      'Responsive mobile-friendly layout',
      'Basic SEO setup',
      'Contact form integration',
      'Basic performance optimization',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Package',
    audience: 'For growing businesses and established brands.',
    priceDisplay: 'Get a Custom Quote',
    priceSubtext: 'Pricing depends on project requirements',
    badge: 'Recommended',
    featured: true,
    defaultService: 'UI/UX Design',
    ctaLabel: 'Choose Professional',
    includes: [
      'Custom UI/UX design',
      'Up to 10 pages',
      'Responsive development',
      'Advanced SEO setup',
      'Contact and inquiry form integration',
      'Performance optimization',
      'Social media integration',
      'Basic analytics integration',
    ],
  },
  {
    id: 'custom',
    name: 'Custom Package',
    audience: 'For businesses with unique requirements.',
    priceDisplay: "Let's Discuss Your Budget",
    priceSubtext: 'Pricing depends on project requirements',
    defaultService: 'Website Development',
    ctaLabel: 'Discuss Your Project',
    includes: [
      'Fully customized website solution',
      'Custom UI/UX design',
      'Advanced functionality',
      'Third-party API integration',
      'E-commerce or dashboard features if required',
      'Advanced performance optimization',
      'Ongoing maintenance options',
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
