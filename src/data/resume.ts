export const profile = {
  name: 'Amirabbas Jalali',
  title: 'Senior Software Engineer',
  summary:
    'Senior Software Engineer with 4+ years of experience building web applications, specializing in frontend engineering, system architecture, and end-to-end product development. Strong in React, Next.js, and TypeScript, with full-stack capabilities and experience leveraging AI-assisted development to build scalable, maintainable products.',
  contact: {
    email: 'amirabbasjalali82@gmail.com',
    github: 'AmirabbasJ',
    githubUrl: 'https://github.com/AmirabbasJ',
    linkedin: 'amirabbas-jalali',
    linkedinUrl: 'https://www.linkedin.com/in/amirabbas-jalali',
  },
} as const;

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
  tech: string[];
  highlights: string[];
}

export const experience: Experience[] = [
  {
    company: 'ETE',
    location: 'Iran',
    role: 'Senior Software Engineer',
    period: 'December 2025 — Present',
    summary:
      'Cross-border e-commerce platform (eteshop.net) with ~145K products and ~1K orders a month. A monorepo of independently deployed services: REST API, storefront and admin, warehouse management (WMS), seller desk, and a product crawler.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'TanStack Query',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Meilisearch',
      'Playwright',
      'Docker',
      'Claude Code',
      'MCP',
    ],
    highlights: [
      'Owned features end-to-end, from database to UI, across 5 apps: API, storefront/admin, WMS, seller desk, and crawler.',
      'Ran AI agents (Ralph) that implement, review, and open PRs in parallel, shifting my role toward writing specs and reviewing changes.',
      'Led a pricing rebuild on full import cost (freight, tax, fees), ending below-cost sales, and gated price changes behind sign-off.',
      'Built MCP tools so AI agents can create, price, and publish products, with every change previewed before saving.',
      'Sped up payment confirmation with AI that reads receipts, prefills amounts, and flags reused ones.',
    ],
  },
  {
    company: 'Linkdent',
    location: 'Netherlands (Remote)',
    role: 'Senior Software Engineer',
    period: 'April 2025 — December 2025',
    summary:
      'Digital dental lab for practice owners and freelance (ZZP) dentists in the Netherlands, replacing a paper-and-phone workflow with a scan-to-delivery pipeline. Sole engineer — architecture, frontend, backend, infra, releases — working directly with the practice owner under Dutch AVG/GDPR.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Cursor',
    ],
    highlights: [
      'Architected and shipped the platform end-to-end as the sole engineer, using Agentic engineering for implementation, debugging, and refactoring across the frontend, backend, and infrastructure.',
      'Transformed and optimized the dental practice website, raising Lighthouse performance from 45 to 100 while reducing LCP by 85% and page weight by 92%.',
      'Collaborated with stakeholders to translate business requirements into production features across 10+ release cycles, spanning ordering, patient management, messaging, and billing workflows.',
      'Built tailored dashboards for 3 user roles—Administrators, Clinic Owners, and Dentists—delivering role-based access across 8 workflow modules and 40+ application pages.',
    ],
  },
  {
    company: 'Dropp Technologies',
    location: 'Iran (Remote)',
    role: 'Frontend Engineer',
    period: 'February 2023 — April 2025',
    summary:
      '11–50 person engineering partner delivering client systems across fintech, education, and IoT. Primary frontend engineer on the Hypernyx IoT line in a team of 4 frontend, 3 backend, and 4 DevOps.',
    tech: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Shadcn/UI',
      'React Query',
      'Redux',
      'Zustand',
      'GraphQL',
      'Apollo Client',
      'Storybook',
      'Chromatic',
      'Cypress',
      'Jest',
      'Docker',
    ],
    highlights: [
      'Led frontend development across multiple client projects, building and maintaining web applications serving 5K+ daily users across diverse industries.',
      'Owned 6+ production admin panels, shipping features and improvements while maintaining performance, reliability, and code quality.',
      'Modernized React build tooling, reducing production build time by 60% (18.8s → 7.6s) and accelerating development and CI feedback.',
      "Created onboarding documentation for Dropp's custom React admin panel, helping new engineers understand the codebase and ramp up faster.",
      'Mentored a junior developer through structured onboarding, code reviews, and technical guidance, enabling independent contributions.',
    ],
  },
  {
    company: 'StartDone',
    location: 'Turkey (Remote)',
    role: 'Frontend Developer',
    period: 'February 2022 — February 2023',
    summary:
      'StartDone builds B2B operations software for companies running physical inventory. The flagship is a warehouse and transport management system (WMS/TMS) for an auto-parts distributor. One of three frontend engineers on a ~10-person technical team.',
    tech: [
      'JavaScript',
      'React',
      'Next.js',
      'WebSocket',
      'Material UI',
      'HTML',
      'CSS',
    ],
    highlights: [
      "Built the operator dashboards that replaced the client's paper receiving and sales records, and made a 60,000-SKU catalog usable in the browser with server-side pagination, filters, and search, so staff could find a part instead of scrolling.",
      'Replaced handwritten waybills with scan-and-confirm picking, cutting mis-picks, wrong shipments, and lost stock to near zero.',
      'Built the dispatch scheduling and live tracking screens: orders are staged at an assigned loading bay before the truck arrives and drivers get their slot on a handheld. Daily outbound capacity doubled, from 4 trucks to 8, and loading time per truck dropped by roughly half.',
      'Kept the dispatch board and tracking views live over WebSocket, so bay status, truck arrivals, and shipment position updated for every operator at once instead of being phoned around the warehouse.',
    ],
  },
];

export const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    label: 'Frontend & UI',
    items: [
      'React',
      'Next.js',
      'TanStack Start',
      'Tanstack Router',
      'Shadcn',
      'Radix UI',
      'Base UI',
      'React Aria',
      'Tailwind',
      'Styled-Components',
      'Mantine',
      'MUI',
      'Ant Design',
      'Motion',
      'GSAP',
      'Three.js',
      'Storybook',
      'Chromatic',
    ],
  },
  {
    label: 'State, Data & Forms',
    items: [
      'TanStack Query',
      'Zustand',
      'Jotai',
      'Redux',
      'XState',
      'GraphQL',
      'Apollo Client',
      'React Hook Form',
      'Formik',
      'Zod',
      'TanStack Table',
    ],
  },
  {
    label: 'Backend & Data',
    items: [
      'Node.js',
      'Express',
      'Socket.IO',
      'WebSocket',
      'Drizzle',
      'Prisma',
      'Mongoose',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Supabase',
      'Better Auth',
      'Auth0',
    ],
  },
  {
    label: 'CMS & Services',
    items: [
      'Strapi',
      'Directus',
      'DatoCMS',
      'Resend',
      'React Email',
      'Sentry',
      'Vercel',
    ],
  },
  {
    label: 'Infra & Build',
    items: [
      'Docker',
      'Kubernetes',
      'Linux',
      'CI/CD',
      'Turborepo',
      'NX',
      'pnpm',
      'Vite',
      'Webpack',
      'Babel',
      'PWA',
    ],
  },
  {
    label: 'Testing & Quality',
    items: [
      'Vitest',
      'Jest',
      'Cypress',
      'Playwright',
      'RTL',
      'ESLint',
      'oxlint',
      'Prettier',
      'Git',
    ],
  },
  {
    label: 'AI',
    items: ['Claude Code', 'Cursor', 'MCP', 'Multi-agent workflows'],
  },
] as const;
