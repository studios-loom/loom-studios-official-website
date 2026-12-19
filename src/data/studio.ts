export interface ProjectItem {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  domainLabel: string;
  typeLabel: string;
  summary: string;
  clippings: string[];
  thumbnail: string;
  href: string;
}

export interface DeliverableItem {
  text: string;
  tag: string;
}

export interface TimelineSegment {
  week: string;
  label: string;
  widthPercent: number;
  tone: 'ink' | 'accent' | 'stone';
}

export interface CapabilityTab {
  id: string;
  label: string;
  scopeOption: string;
  eyebrow: string;
  timeline: string;
  headline: string;
  description: string;
  deliverables: DeliverableItem[];
  sprintPhases: TimelineSegment[];
  bestFor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'coffee-shop-demo',
    index: '01',
    tabLabel: '01 COFFEE',
    title: 'Coffee Shop Demo',
    domainLabel: 'demo-coffee-shop.connect-loomstudios.workers.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Warm, minimalist coffee shop storefront designed for quick browsing and effortless ordering.',
    clippings: ['Brew & Menu Layout', 'Clean Editorial Palette', 'Mobile-First Flow'],
    thumbnail: '/thumbnails/coffee-shop.png',
    href: 'https://demo-coffee-shop.connect-loomstudios.workers.dev/',
  },
  {
    id: 'event-management-demo',
    index: '02',
    tabLabel: '02 EVENTS',
    title: 'Event Management Demo',
    domainLabel: 'event-management-demo-website.pages.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Structured event planning platform built to highlight schedules, services, and effortless inquiries.',
    clippings: ['Service Showcase', 'Event Inquiry Funnel', 'Clear Section Hierarchy'],
    thumbnail: '/thumbnails/event-management.png',
    href: 'https://event-management-demo-website.pages.dev/',
  },
  {
    id: 'fashion-store-demo',
    index: '03',
    tabLabel: '03 FASHION',
    title: 'Fashion Store Demo',
    domainLabel: 'demo-fashion-store.connect-loomstudios.workers.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Modern apparel storefront with clean lookbook framing and distraction-free product discovery.',
    clippings: ['Lookbook Grid', 'Product Display Cards', 'Minimal Storefront UX'],
    thumbnail: '/thumbnails/fashion-store.png',
    href: 'https://demo-fashion-store.connect-loomstudios.workers.dev/',
  },
  {
    id: 'cafe-demo',
    index: '04',
    tabLabel: '04 CAFÉ',
    title: 'Café Demo',
    domainLabel: 'demo-cafe.connect-loomstudios.workers.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Interactive café website balancing cozy brand storytelling with clear menus and reservation flows.',
    clippings: ['Interactive Menu', 'Table Booking UX', 'Responsive Mobile Nav'],
    thumbnail: '/thumbnails/cafe.png',
    href: 'https://demo-cafe.connect-loomstudios.workers.dev/',
  },
  {
    id: 'restaurant-demo',
    index: '05',
    tabLabel: '05 DINING',
    title: 'Restaurant Demo',
    domainLabel: 'demo-restaurant.connect-loomstudios.workers.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Hospitality-focused restaurant site tailored for showcasing signature dishes, ambiance, and bookings.',
    clippings: ['Signature Dish Feature', 'Dining Atmosphere', 'Fast Mobile Menu'],
    thumbnail: '/thumbnails/restaurant.png',
    href: 'https://demo-restaurant.connect-loomstudios.workers.dev/',
  },
  {
    id: 'perfume-shop-demo',
    index: '06',
    tabLabel: '06 PERFUME',
    title: 'Perfume Shop Demo',
    domainLabel: 'demo-perfume-shop.connect-loomstudios.workers.dev',
    typeLabel: 'TYPE: DEMO BUILD',
    summary:
      'Refined fragrance e-commerce showcase emphasizing visual elegance and crisp product presentation.',
    clippings: ['Fragrance Catalog', 'Luxury Minimal Spacing', 'High-Contrast Type'],
    thumbnail: '/thumbnails/perfume-shop.png',
    href: 'https://demo-perfume-shop.connect-loomstudios.workers.dev/',
  },
];

export const CAPABILITIES: CapabilityTab[] = [
  {
    id: 'mvp-build',
    label: 'MVP Build',
    scopeOption: 'MVP Build',
    eyebrow: 'CAPABILITY 01 // END-TO-END',
    timeline: '~4–6 weeks',
    headline: 'From rough spec to a working product in production.',
    description:
      'For founders who need their first real version shipped cleanly: designed, engineered, wired to a database, and deployed on your own accounts.',
    deliverables: [
      {
        text: 'Product flow mapping, wireframes, and sharp UI design system',
        tag: 'FIGMA',
      },
      {
        text: 'Responsive frontend (React, Vite or Next.js, TypeScript, Tailwind)',
        tag: 'REACT / TS',
      },
      {
        text: 'Backend API, database schema, authentication, and core business logic',
        tag: 'API / DB',
      },
      {
        text: 'Staging environment, cross-device QA, and live production deploy',
        tag: 'QA / DEPLOY',
      },
      {
        text: 'Full Git repository ownership and plainspoken handoff notes',
        tag: 'GIT',
      },
    ],
    sprintPhases: [
      { week: 'WK 1', label: 'Spec & Flow', widthPercent: 20, tone: 'ink' },
      { week: 'WK 2–3', label: 'UI + Build', widthPercent: 35, tone: 'accent' },
      { week: 'WK 4–5', label: 'API + QA', widthPercent: 30, tone: 'stone' },
      { week: 'WK 6', label: 'Deploy', widthPercent: 15, tone: 'ink' },
    ],
    bestFor: 'Founders launching a SaaS MVP, booking tool, or internal web platform.',
  },
  {
    id: 'design-frontend',
    label: 'Design + Frontend',
    scopeOption: 'Design + Frontend',
    eyebrow: 'CAPABILITY 02 // INTERFACE',
    timeline: '~2–4 weeks',
    headline: 'Distinctive marketing sites and fast web app interfaces.',
    description:
      'When your backend already exists, or you need a flagship website that actually explains what you build without looking like a cloned template.',
    deliverables: [
      {
        text: 'Custom art direction, typography pairing, and flat component library',
        tag: 'ART DIR',
      },
      {
        text: 'Responsive React + Vite + Tailwind CSS implementation',
        tag: 'VITE / TW',
      },
      {
        text: 'Restrained, purposeful motion and micro-interactions',
        tag: 'MOTION',
      },
      {
        text: 'Form validation, SEO metadata, semantic HTML, and accessibility checks',
        tag: 'A11Y / SEO',
      },
      {
        text: 'Performance pass and clean handoff ready for your team to extend',
        tag: 'HANDOFF',
      },
    ],
    sprintPhases: [
      { week: 'DAY 1–3', label: 'Audit & Spec', widthPercent: 15, tone: 'ink' },
      { week: 'WK 1–2', label: 'UI System', widthPercent: 35, tone: 'accent' },
      { week: 'WK 2–3', label: 'React Build', widthPercent: 35, tone: 'stone' },
      { week: 'WK 4', label: 'Polish & QA', widthPercent: 15, tone: 'ink' },
    ],
    bestFor: 'Product launches, studio sites, and SaaS teams upgrading their UI.',
  },
  {
    id: 'white-label',
    label: 'White-Label Partner',
    scopeOption: 'White-Label Partner',
    eyebrow: 'CAPABILITY 03 // EXECUTION',
    timeline: 'Ongoing / Sprint',
    headline: 'Reliable engineering behind your studio’s designs.',
    description:
      'I plug directly into UI/UX studios and small agencies to turn finished Figma files into pixel-faithful, maintainable code under your name and timeline.',
    deliverables: [
      {
        text: 'Direct Slack/Linear/GitHub integration with your project lead',
        tag: 'SLACK / GIT',
      },
      {
        text: 'Exact spacing, type scale, and responsive behavior from Figma',
        tag: 'FIGMA 1:1',
      },
      {
        text: 'Clean pull requests with strict TypeScript and zero build warnings',
        tag: 'STRICT TS',
      },
      {
        text: 'Edge-case handling for mobile viewports, empty states, and interactions',
        tag: 'MOBILE QA',
      },
      {
        text: 'No client poaching, clear fixed-sprint or retainer billing',
        tag: 'RETAINER',
      },
    ],
    sprintPhases: [
      { week: 'SYNC', label: 'Brief & Repo', widthPercent: 15, tone: 'ink' },
      { week: 'SPRINT 1', label: 'Core Screens', widthPercent: 35, tone: 'accent' },
      { week: 'SPRINT 2', label: 'Integrations', widthPercent: 30, tone: 'stone' },
      { week: 'HANDOFF', label: 'PRs & QA', widthPercent: 20, tone: 'ink' },
    ],
    bestFor: 'Design studios and independent designers who want a dependable dev partner.',
  },
  {
    id: 'android-apps',
    label: 'Android Apps',
    scopeOption: 'Android App Development',
    eyebrow: 'CAPABILITY 04 // MOBILE',
    timeline: '~4–6 weeks',
    headline: 'Native Android apps built for speed and everyday reliability.',
    description:
      'Native Android app design, development, and deployment, from clean UI to reliable backend/API integration.',
    deliverables: [
      { text: 'Native Android UI/UX', tag: 'MATERIAL' },
      { text: 'API, Auth & Cloud Integration', tag: 'API / AUTH' },
      { text: 'Testing Across Screen Sizes', tag: 'DEVICE QA' },
      { text: 'APK / Play Store Ready Handoff', tag: 'PLAY STORE' },
    ],
    sprintPhases: [
      { week: 'WK 1', label: 'Flows & Spec', widthPercent: 20, tone: 'ink' },
      { week: 'WK 2–3', label: 'Screens & Nav', widthPercent: 35, tone: 'accent' },
      { week: 'WK 4–5', label: 'APIs & Auth', widthPercent: 30, tone: 'stone' },
      { week: 'WK 6', label: 'APK & QA', widthPercent: 15, tone: 'ink' },
    ],
    bestFor: 'Founders and businesses launching a dedicated Android product or companion app.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope & Spec',
    description:
      'Locked scope, stack, and milestones before a single line of code is written.',
    output: 'OUT: SCOPE & TIMELINE',
  },
  {
    number: '02',
    title: 'Interface & System',
    description:
      'Component-first UI and flows built around real screens, not filler.',
    output: 'OUT: UI SYSTEM & FLOWS',
  },
  {
    number: '03',
    title: 'Engineering & QA',
    description:
      'Web and Android builds checked across real viewports, APIs, and edge cases.',
    output: 'OUT: BUILD & QA REPORT',
  },
  {
    number: '04',
    title: 'Launch & Handoff',
    description:
      'Deployed live with clean handoff notes and full studios-loom repo ownership.',
    output: 'OUT: REPO & DEPLOY HANDOFF',
  },
];
