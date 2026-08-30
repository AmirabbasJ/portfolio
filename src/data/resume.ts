export const profile = {
  name: 'Amirabbas Jalali',
  title: 'Frontend Engineer',
  summary:
    'Front-end engineer with 4+ years of experience specializing in React and Next.js. Focused on transforming ideas into polished, maintainable applications and applying technology to solve real-world problems effectively.',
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
    company: 'Tandartspraktijk Westeinde',
    location: 'Netherlands',
    role: 'Full-Stack Engineer',
    period: 'January 2026 — Present',
    summary:
      'Designed and launched a full-stack B2B platform from concept to production, now serving 500+ users across Administrators, Clinic Owners, and Dentists.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Material UI',
      'Supabase',
      'Cursor',
    ],
    highlights: [
      'Architected and shipped the platform end-to-end, using Cursor and AI-assisted development to accelerate implementation, debugging, refactoring, and test coverage across the stack.',
      'Transformed and optimized the dental practice website, raising Lighthouse performance from 45 to 100 while reducing LCP by 85% and page weight by 92%.',
      'Collaborated with stakeholders to translate business requirements into production features across 10+ release cycles, spanning ordering, patient management, messaging, and billing workflows.',
      'Built tailored dashboards for 3 user roles—Administrators, Clinic Owners, and Dentists—delivering role-based access across 8 workflow modules and 40+ application pages.',
    ],
  },
  {
    company: 'ThePersa',
    location: 'Canada',
    role: 'Frontend Engineer',
    period: 'May 2025 — January 2026',
    summary:
      'Engineered and scaled a healthcare administration platform, working closely with stakeholders to deliver scalable, user-focused solutions.',
    tech: ['React', 'TypeScript', 'React Query', 'Tailwind CSS', 'Shadcn/UI'],
    highlights: [
      'Built and shipped core features for a healthcare platform used by medical professionals to monitor patient health and daily routines.',
      'Refactored generated React code into reusable components, hooks, and API modules, reducing code duplication by 57% (from 14% to 6%).',
      'Aligned backend engineers, designers, and product stakeholders on requirements and trade-offs to deliver user-focused dashboards.',
      'Contributed to technical discussions, feature planning, and code reviews to maintain consistency and code quality across the project.',
    ],
  },
  {
    company: 'Dropp',
    location: 'Iran',
    role: 'Senior Frontend Engineer',
    period: 'February 2023 — May 2025',
    summary:
      'Served as a Senior Frontend Engineer, delivering scalable web applications and admin dashboards while collaborating with cross-functional teams in a fast-paced environment.',
    tech: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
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
      'Git',
    ],
    highlights: [
      'Led frontend development across multiple client projects, building and maintaining web applications serving 5K+ daily users across diverse industries.',
      'Owned 6+ production admin panels, shipping features and improvements while maintaining performance, reliability, and code quality.',
      'Modernized React build tooling, reducing production build time by 60% (18.8s → 7.6s) and accelerating development and CI feedback.',
      'Mentored a junior developer through structured onboarding, code reviews, and technical guidance, enabling independent contributions.',
    ],
  },
  {
    company: 'StartDone',
    location: 'Turkey',
    role: 'Frontend Developer',
    period: 'January 2022 — February 2023',
    summary:
      'Developed responsive, high-quality web applications for clients across diverse industries, focusing on performance, usability, and maintainable frontend architecture.',
    tech: [
      'JavaScript',
      'React',
      'Next.js',
      'Material UI',
      'GSAP',
      'HTML',
      'CSS',
    ],
    highlights: [
      'Orchestrated the integration of the Next.js framework, enabling efficient server-side rendering and seamless routing, resulting in a reduction in page load time and an increase in search engine rankings.',
      'Designed and delivered responsive React websites for clients spanning healthcare, business, and other industry domains.',
      'Worked closely with designers to translate UI/UX concepts into polished, production-ready user interfaces.',
      'Optimized website performance and SEO through server-side rendering and frontend best practices.',
      'Drove delivery across diverse client projects, adapting frontend solutions to evolving business requirements and consistently meeting changing timelines.',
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
      'Shadcn',
      'Styled-Components',
      'Tailwind',
      'Mantine',
      'MUI',
      'Ant Design',
      'Motion',
      'GSAP',
      'Three.js',
      'i18next',
      'Vite',
      'Webpack',
      'Babel',
      'PWA',
      'Storybook',
      'Chromatic',
    ],
  },
  {
    label: 'State, Data & Forms',
    items: [
      'React Query',
      'Redux',
      'Zustand',
      'GraphQL',
      'Apollo Client',
      'React Hook Form',
      'Formik',
      'Zod',
      'TanStack Table',
    ],
  },
  {
    label: 'Backend & Infrastructure',
    items: [
      'Node.js',
      'Express',
      'WebSocket',
      'CI/CD',
      'Prisma',
      'MongoDB',
      'Supabase',
      'Docker',
      'Kubernetes',
      'Linux',
    ],
  },
  {
    label: 'Testing & Tooling',
    items: [
      'Cypress',
      'Jest',
      'Mocha',
      'Vitest',
      'RTL',
      'NX',
      'Cursor',
      'ESLint',
      'Prettier',
      'NPM',
      'Git',
    ],
  },
] as const;
