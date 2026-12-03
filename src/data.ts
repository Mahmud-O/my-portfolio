// All content is real: projects and live URLs come from the original
// portfolio's data file; experience and education come from Mahmoud's CV.
// Images are served LOCALLY from this repo's public/img (deployed by Vercel
// under /img). The logo SVG is served by Vercel with the correct MIME type,
// so it renders fine locally — no remote CDN needed.

const IMG = '/img'

export const socials = {
  github: 'https://github.com/Mahmud-O',
  linkedin: 'https://www.linkedin.com/in/ma252002/',
  whatsapp: 'https://wa.me/201016074277',
  facebook: 'https://www.facebook.com/mahmoud.osama.550367',
  email: 'mahmoud4h5@gmail.com',
}

export const portraits = {
  hero: `${IMG}/gen/modern%20style%203.png`,
  footer: `${IMG}/gen/modern%20style%20avatar.png`,
}

export interface Project {
  title: string
  description: string
  tags: string[]
  image: string
  liveUrl: string
  year: number
}

export const projects: Project[] = [
  {
    title: 'PrepYou.ai Waiting List',
    description:
      'Full-pipeline AI interview preparation platform — from CV review and MCQ assessment to live technical interviews with a coding challenge, powered by AI integrations, Shadcn UI and Framer Motion.',
    tags: ['React', 'AI Integration', 'Shadcn UI', 'Framer Motion'],
    image: `${IMG}/projects/project-16.jpg`,
    liveUrl: 'https://prepyouai-waiting-list.vercel.app/',
    year: 2026,
  },
  {
    title: 'XSPEED — Express Logistics',
    description:
      'The fastest regional and international express logistics in Egypt and MENA. Real-time telemetry tracking, competitive freight rates, and 220+ global trade corridors.',
    tags: ['Next.js', 'Redux Toolkit', 'React Query', 'Tailwind CSS'],
    image: `${IMG}/projects/project-18.png`,
    liveUrl: 'https://exspeeds.com',
    year: 2026,
  },
  {
    title: 'ShopFlow-ECommerce',
    description:
      'Production-grade e-commerce platform featuring centralized state via Redux Toolkit, server-state caching with React Query, and a fully responsive storefront styled with Tailwind CSS.',
    tags: ['React', 'Redux Toolkit', 'React Query', 'Tailwind CSS'],
    image: `${IMG}/projects/project-01.png`,
    liveUrl: 'https://shopflow-alpha.vercel.app/',
    year: 2024,
  },
  {
    title: 'Ali-Dynasty-Chronicles',
    description:
      'Interactive bilingual historical platform chronicling the Muhammad Ali Pasha dynasty (1805–1952), featuring scroll-driven GSAP timeline animations and full Arabic/English language support.',
    tags: ['React', 'GSAP', 'TypeScript', 'i18n'],
    image: `${IMG}/projects/project-07.jpg`,
    liveUrl: 'https://ali-dynasty-chronicles.vercel.app',
    year: 2025,
  },
  {
    title: 'Streamflix-Clone',
    description:
      'Feature-rich Netflix clone with secure JWT authentication, protected route guards, dynamic search with debounced queries, and a pixel-perfect responsive UI.',
    tags: ['React', 'JWT Auth', 'Protected Routes', 'TMDB API'],
    image: `${IMG}/projects/project-06.jpg`,
    liveUrl: 'https://stream25flix.vercel.app',
    year: 2025,
  },
  {
    title: 'CreatorPreneur-Landing-Page',
    description:
      'High-conversion landing page powered by Sanity CMS for dynamic content, featuring full RTL/LTR layout support, dark mode theming, and fluid scroll animations via Framer Motion.',
    tags: ['React', 'Sanity CMS', 'Framer Motion', 'RTL'],
    image: `${IMG}/projects/project-03.jpg`,
    liveUrl: 'https://creatorpreneur-academy.netlify.app/',
    year: 2024,
  },
  {
    title: 'Elrouby-World-Template',
    description:
      'Clean agency/portfolio template meticulously converted from PSD to semantic, accessible HTML and modular CSS with responsive breakpoints.',
    tags: ['HTML5', 'CSS3', 'Responsive', 'Accessibility'],
    image: `${IMG}/projects/project-14.jpg`,
    liveUrl: 'https://Mahmud-O.github.io/HTML_And_CSS_Template_Three/',
    year: 2025,
  },
  {
    title: 'Weather-App',
    description:
      'Glassmorphism-styled weather dashboard with real-time API fetching, 5-day forecasts, and geolocation-based city detection — built with Vanilla JavaScript.',
    tags: ['JavaScript', 'REST API', 'Geolocation'],
    image: `${IMG}/projects/project-05.jpg`,
    liveUrl: 'https://Mahmud-O.github.io/Weather-Dashboard/',
    year: 2024,
  },
]

export interface ExperienceItem {
  role: string
  org: string
  location: string
  period: string
  current?: boolean
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Freelance Full Stack Developer',
    org: 'Self-Employed',
    location: 'Cairo, Egypt',
    period: '2025 — Present',
    current: true,
    points: [
      'SaaS student & teacher management dashboard in Next.js, TypeScript, Zustand and Apache ECharts with NextAuth, plus a companion Flutter app.',
      'Modernized a bilingual Arabic/English logistics platform from WordPress to Next.js with a Laravel backend.',
      'XSPEED blog and SEO work, plus a Shopify product page.',
    ],
  },
  {
    role: 'Full Stack Developer Trainee',
    org: 'Digital Pioneers Initiative (Digilians) — Egyptian Military Academy',
    location: 'Cairo, Egypt',
    period: 'Jan 2026 — Jun 2026',
    points: [
      'Full-stack training with the Digital Pioneers Initiative at the Egyptian Military Academy.',
    ],
  },
  {
    role: 'Front-End Developer Trainee',
    org: 'Information Technology Institute (ITI)',
    location: 'Benha, Egypt',
    period: 'Aug 2025 — Sep 2025',
    points: [
      'Built StreamFlix — a Netflix-style streaming app that achieved 1st place among the graduation training projects.',
    ],
  },
  {
    role: "BSc Mathematics and Computer Science",
    org: 'Faculty of Science, Benha University',
    location: 'Benha, Egypt',
    period: 'Sep 2021 — Jun 2025',
    points: ['Bachelor’s degree in Mathematics and Computer Science.'],
  },
]

export const skills = [
  'Next.js',
  'React 19',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
  'Socket.io',
  'Redux Toolkit',
  'Zustand',
  'TanStack Query',
  'Tailwind CSS',
  'shadcn/ui',
  'Supabase',
  'Firebase',
  'Docker',
  'GitHub Actions',
]

export const logo = {
  // Both use the real logo SVG served locally from /img. The old
  // navbar PNG (logo-256.png) is NOT the logo — just a black glow square —
  // so it must not be used anywhere.
  navbar: `${IMG}/Mahmoud%20Osama%20Logo.svg`,
  // Footer: the official full logo, large and lazy-loaded below the fold.
  full: `${IMG}/Mahmoud%20Osama%20Logo.svg`,
}

export interface Service {
  title: string
  description: string
  image: string
  accent: string
  features: string[]
  icon: 'code' | 'palette' | 'server' | 'database' | 'mobile' | 'gauge'
}

// Service content copied from the original portfolio's constants — real
// titles, descriptions, features and accent colours, unchanged.
export const services: Service[] = [
  {
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web application development using the MERN stack, from database design to pixel-perfect UIs.',
    image: `${IMG}/services/fullstack.png`,
    accent: '#c8353a',
    features: ['React.js & Next.js', 'Node.js & Express.js', 'MongoDB & Mongoose', 'RESTful API Design'],
    icon: 'code',
  },
  {
    title: 'Front-End Engineering',
    description:
      'Building responsive, high-performance user interfaces with modern frameworks and design systems.',
    image: `${IMG}/services/frontend.png`,
    accent: '#9e2a2f',
    features: ['TypeScript & React.js', 'Tailwind CSS & Shadcn UI', 'Responsive Design', 'Performance Optimization'],
    icon: 'palette',
  },
  {
    title: 'Back-End & API Development',
    description:
      'Designing robust, scalable server architectures with secure authentication and efficient data handling.',
    image: `${IMG}/services/backend.png`,
    accent: '#a78bfa',
    features: ['RESTful APIs', 'JWT Authentication', 'Database Architecture', 'Middleware & Validation'],
    icon: 'server',
  },
  {
    title: 'Database Design & Management',
    description:
      'Structuring efficient database schemas for scalability, speed, and data integrity.',
    image: `${IMG}/services/database.png`,
    accent: '#4ade80',
    features: ['MongoDB & Mongoose', 'PostgreSQL & Prisma', 'Redis Caching', 'Schema Optimization'],
    icon: 'database',
  },
  {
    title: 'UI/UX & Responsive Design',
    description:
      'Crafting accessible, mobile-first interfaces with smooth interactions and modern aesthetics.',
    image: `${IMG}/services/uiux.png`,
    accent: '#f472b6',
    features: ['Mobile-First Approach', 'CSS Grid & Flexbox', 'Accessibility (a11y)', 'Dark Mode & Theming'],
    icon: 'mobile',
  },
  {
    title: 'Performance & SEO Optimization',
    description:
      'Optimizing applications for speed, search visibility, and production-grade reliability.',
    image: `${IMG}/services/performance.png`,
    accent: '#fbbf24',
    features: ['Core Web Vitals', 'Code Splitting', 'SEO Best Practices', 'Load Time Reduction'],
    icon: 'gauge',
  },
]

export const scenes = [
  { id: 'intro', label: '01 · Intro' },
  { id: 'about', label: '02 · About' },
  { id: 'work', label: '03 · Work' },
  { id: 'journey', label: '04 · Journey' },
  { id: 'services', label: '05 · Services' },
  { id: 'contact', label: '06 · Contact' },
]
