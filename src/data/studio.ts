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
  phase: string;
  label: string;
  widthPercent: number;
  tone: 'ink' | 'accent' | 'stone';
}

export interface CapabilityTab {
  id: string;
  label: string;
  scopeOption: string;
  eyebrow: string;
  headline: string;
  description: string;
  deliverables: DeliverableItem[];
  sprintPhases: TimelineSegment[];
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
    id: 'web',
    label: 'Web',
    scopeOption: 'Web',
    eyebrow: 'CAPABILITY 01 // WEB',
    headline: 'Custom responsive websites and web apps built for speed.',
    description:
      'From focused marketing pages to full interactive web applications, crafted cleanly around your content without bloated templates.',
    deliverables: [
      { text: 'Custom responsive websites and landing pages', tag: 'UI / UX' },
      { text: 'Interactive web applications with React, Vite, and TypeScript', tag: 'FRONTEND' },
      { text: 'Performance optimization and clean mobile layouts', tag: 'PERF' },
      { text: 'Semantic HTML, SEO metadata, and accessibility checks', tag: 'SEO / A11Y' },
      { text: 'Production deployment with full source code handoff', tag: 'DEPLOY' },
    ],
    sprintPhases: [
      { phase: 'PHASE 01', label: 'Discovery', widthPercent: 20, tone: 'ink' },
      { phase: 'PHASE 02', label: 'UI & Layout', widthPercent: 25, tone: 'accent' },
      { phase: 'PHASE 03', label: 'Frontend Build', widthPercent: 35, tone: 'stone' },
      { phase: 'PHASE 04', label: 'QA & Launch', widthPercent: 20, tone: 'ink' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    scopeOption: 'Mobile',
    eyebrow: 'CAPABILITY 02 // MOBILE',
    headline: 'Cross-platform and Android apps that feel sharp on real phones.',
    description:
      'Thoughtful mobile interfaces paired with dependable state management, offline resilience, and smooth backend connectivity.',
    deliverables: [
      { text: 'Cross-platform and Android mobile app development', tag: 'ANDROID' },
      { text: 'Clean native-feeling UI, navigation, and screen flows', tag: 'MOBILE UI' },
      { text: 'Reliable state management and offline handling', tag: 'STATE' },
      { text: 'REST/GraphQL API integration and authentication wiring', tag: 'API SYNC' },
      { text: 'Device testing and Play Store / APK ready handoff', tag: 'APK / STORE' },
    ],
    sprintPhases: [
      { phase: 'PHASE 01', label: 'App Flows', widthPercent: 20, tone: 'ink' },
      { phase: 'PHASE 02', label: 'Screen Build', widthPercent: 30, tone: 'accent' },
      { phase: 'PHASE 03', label: 'API Wiring', widthPercent: 30, tone: 'stone' },
      { phase: 'PHASE 04', label: 'Device QA & APK', widthPercent: 20, tone: 'ink' },
    ],
  },
  {
    id: 'backend-integration',
    label: 'Backend Integration',
    scopeOption: 'Backend Integration',
    eyebrow: 'CAPABILITY 03 // SYSTEMS',
    headline: 'Clean APIs, data architecture, and third-party wiring.',
    description:
      'Practical backend engineering that connects your web and mobile interfaces to real databases, auth, payments, and cloud services.',
    deliverables: [
      { text: 'REST and GraphQL API design and integration', tag: 'API' },
      { text: 'Database schema modeling and secure authentication', tag: 'DB / AUTH' },
      { text: 'Third-party wiring for payments, email, and file storage', tag: 'SERVICES' },
      { text: 'Cloud deployment setup and core security basics', tag: 'CLOUD' },
      { text: 'Clear endpoint documentation and repository handoff', tag: 'DOCS' },
    ],
    sprintPhases: [
      { phase: 'PHASE 01', label: 'Data Modeling', widthPercent: 25, tone: 'ink' },
      { phase: 'PHASE 02', label: 'API & Auth', widthPercent: 30, tone: 'accent' },
      { phase: 'PHASE 03', label: 'Integrations', widthPercent: 25, tone: 'stone' },
      { phase: 'PHASE 04', label: 'Deploy & Docs', widthPercent: 20, tone: 'ink' },
    ],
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
