import { IoMdMail } from 'react-icons/io'
import { IoLogoWhatsapp } from 'react-icons/io'
import {
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaFacebookF,
  FaCode,
  FaPalette,
  FaServer,
  FaDatabase,
  FaMobileScreen,
  FaGaugeHigh,
  FaRocket,
  FaGraduationCap
} from 'react-icons/fa6'
import { ContactLink, ServiceItem, TimelineItem } from './types'

// ============================================================================
// Contact Links
// ============================================================================
export const contactLinks: ContactLink[] = [
  {
    icon: IoMdMail,
    label: 'Email',
    value: 'mahmoud4h5@gmail.com',
    href: 'mailto:mahmoud4h5@gmail.com',
    accent: '#dc2626',
    bg: 'rgba(220,38,38,0.08)',
  },
  {
    icon: FaPhone,
    label: 'Phone',
    value: '+20 101 607 4277',
    href: 'tel:+201016074277',
    accent: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/Mahmud-O',
    href: 'https://github.com/Mahmud-O',
    accent: '#e2e8f0',
    bg: 'rgba(255,255,255,0.06)',
  },
]

// ============================================================================
// Services Constants
// ============================================================================
export const services: ServiceItem[] = [
  {
    title: 'Full-Stack Web Development',
    description: 'A complete product, not just code — from database to pixel-perfect UI, shipped as one fast, reliable web app.',
    icon: FaCode,
    accent: '#c8353a',
    features: ['Next.js & React 19', 'Node.js & Express.js', 'PostgreSQL & MongoDB', 'REST & GraphQL APIs'],
    image: '/img/services/fullstack.webp',
  },
  {
    title: 'Front-End Engineering',
    description: 'Interfaces that feel instant and look premium — responsive, accessible, and built to keep visitors engaged.',
    icon: FaPalette,
    accent: '#9e2a2f',
    features: ['TypeScript & React.js', 'Tailwind CSS & shadcn/ui', 'Redux Toolkit & Zustand', 'TanStack Query'],
    image: '/img/services/frontend.webp',
  },
  {
    title: 'Back-End & API Development',
    description: 'Secure, scalable APIs and server logic your product can grow on — auth, validation, and clean architecture included.',
    icon: FaServer,
    accent: '#a78bfa',
    features: ['RESTful & GraphQL APIs', 'JWT Authentication', 'Socket.io', 'Clean Architecture'],
    image: '/img/services/backend.webp',
  },
  {
    title: 'Database Design & Management',
    description: 'Schemas designed for speed and scale, so your app stays fast as your data — and your users — grow.',
    icon: FaDatabase,
    accent: '#4ade80',
    features: ['PostgreSQL & Prisma', 'MongoDB & Mongoose', 'Redis Caching', 'Supabase & Firebase'],
    image: '/img/services/database.webp',
  },
  {
    title: 'UI/UX & Responsive Design',
    description: 'Mobile-first designs that work beautifully on every screen and turn casual visitors into customers.',
    icon: FaMobileScreen,
    accent: '#f472b6',
    features: ['Mobile-First Approach', 'Tailwind CSS & Material UI', 'Accessibility (a11y)', 'shadcn/ui & Bootstrap'],
    image: '/img/services/uiux.webp',
  },
  {
    title: 'Performance & SEO Optimization',
    description: 'Faster loads, better search rankings, happier users — optimized Core Web Vitals and production-grade reliability.',
    icon: FaGaugeHigh,
    accent: '#fbbf24',
    features: ['Core Web Vitals', 'Docker & GitHub Actions', 'Vite & Vercel', 'Load Time Reduction'],
    image: '/img/services/performance.webp',
  },
]

// ============================================================================
// Experience Constants
// ============================================================================
export const timelineData: TimelineItem[] = [
  {
    id: 'exp-0',
    period: '2025 - Present',
    role: 'Freelance Full Stack Developer',
    org: 'Self-Employed, Cairo, Egypt',
    desc: 'Shipping real products for real clients — full-stack web apps, dashboards and e-commerce, from first brief to live deployment.',
    bullets: [
      'Built a SaaS-style student and teacher management web dashboard using Next.js, TypeScript, Zustand, Apache ECharts, and NextAuth, alongside a Flutter mobile application.',
      'Modernized a bilingual Arabic/English logistics platform by replacing its WordPress frontend with Next.js, building a dedicated dashboard, and integrating the new frontend with the existing WordPress CMS and Laravel backend.',
      'Improved the XSPEED Blog and SEO-related experience through frontend modernization and delivered the application live; also delivered a Shopify product page focused on product presentation and e-commerce usability.',
    ],
    accent: '#c8353a',
    icon: FaCode,
    type: 'experience',
  },
  {
    id: 'exp-1',
    period: 'Jan 2026 - Jun 2026',
    role: 'Full Stack Developer Trainee',
    org: 'Digital Pioneers Initiative (Digilians) - Egyptian Military Academy, Cairo',
    desc: 'Full-stack training in Node.js, Express.js and databases — building real application features in an Agile team.',
    bullets: [
      'Implemented Node.js/Express.js APIs, database integrations, and full-stack application features while working with relational and NoSQL databases.',
      'Collaborated in an Agile team focused on application development, maintainability, and performance.',
    ],
    accent: '#a78bfa',
    icon: FaServer,
    type: 'experience',
  },
  {
    id: 'exp-2',
    period: 'Aug - Sep 2025',
    role: 'Front-End Developer Training',
    org: 'Information Technology Institute (ITI), Benha, Egypt',
    desc: 'Intensive hands-on React.js and Next.js training — and a graduation project that took 1st place.',
    bullets: [
      'Engineered React.js/Next.js interfaces using reusable components and modular frontend architecture.',
      'Presented StreamFlix, which achieved 1st place among graduation training projects.',
    ],
    accent: '#9e2a2f',
    icon: FaRocket,
    type: 'experience',
  },
  {
    id: 'edu-1',
    period: 'Sep 2021 - Jun 2025',
    role: "Bachelor's Degree in Mathematics and Computer Science",
    org: 'Faculty of Science, Benha University, Egypt',
    desc: 'Graduated with a Good grade. Graduation Project: Ali Dynasty Chronicles (Excellent grade) - an interactive historical timeline built with React.js, TypeScript and Tailwind CSS. Relevant courses: Data Structures, Web Programming, Software Engineering, AI.',
    accent: '#f63d3dad',
    icon: FaGraduationCap,
    type: 'education',
  },
]

// ============================================================================
// Navigation Links
// ============================================================================
export const NAV_LINKS = [
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

// ============================================================================
// Social Links — confirmed only. Do NOT add X / Instagram / YouTube / TikTok.
// LinkedIn https://www.linkedin.com/in/ma252002/ is the correct profile.
// WhatsApp +20 101 607 4277 CONFIRMED by the CV (Mahmoud_Osama_Full_Stack.pdf);
// the live-site audit number wa.me/201553830219 was wrong.
// Facebook mahmoud.osama.550367 is still UNCONFIRMED — the CV does not list Facebook.
// ============================================================================
export const SOCIAL_LINKS = [
  { name: 'Email', href: 'mailto:mahmoud4h5@gmail.com', icon: IoMdMail },
  { name: 'WhatsApp', href: 'https://wa.me/201016074277', icon: IoLogoWhatsapp },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ma252002/', icon: FaLinkedin },
  { name: 'Facebook', href: 'https://www.facebook.com/mahmoud.osama.550367', icon: FaFacebookF },
  { name: 'GitHub', href: 'https://github.com/Mahmud-O', icon: FaGithub },
]