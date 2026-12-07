export type SocialPlatform = "github" | "linkedin";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  stack: string[];
  /** Optional URL to the live project */
  liveUrl?: string;
  /** Optional URL to the public source repository */
  repoUrl?: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  isCurrent?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
}

export const SITE_CONFIG = {
  brandName: "MUKESH CHOUHAN",
  shortName: "Mukesh Chouhan",
  roleTitle: "Web Developer & Freelancer",
  eyebrow: "WEB DEVELOPER · FREELANCER",
  availabilityText: "Available for freelance projects",
  description:
    "I'm Mukesh, a web developer focused on creating modern websites and thoughtful digital experiences for businesses.",
  email: "vishal35036@gmail.com",
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/vishallchouhan",
    handle: "@vishallchouhan",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mukesh-chouhxn/",
    handle: "in/mukesh-chouhxn",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  heading: "Web Developer & Freelancer building clear, reliable websites.",
  paragraphs: [
    "I'm Mukesh Chouhan, a Web Developer and Freelancer focused on creating modern, responsive websites for businesses.",
    "Alongside my freelance web development work, I currently serve as a Graduate Trainee in Digital HSE at Vedanta Limited – Cairn Oil & Gas. Previously, I worked as a Web Developer at JCR Cab and Visam Solutions.",
    "I enjoy turning ideas into clean, practical websites with straightforward navigation, readable design, and solid performance across devices.",
  ],
} as const;

/**
 * Established technologies are kept strictly separate from technologies
 * currently being learned or explored.
 */
export const SKILL_GROUPS: {
  established: SkillGroup;
  learning: SkillGroup;
} = {
  established: {
    id: "established-skills",
    label: "Core Stack",
    description: "Technologies used regularly across web projects.",
    items: [
      "WordPress",
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Elementor",
      "ACF",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  learning: {
    id: "learning-skills",
    label: "Currently Learning",
    description: "Areas actively being studied and practiced.",
    items: [
      "Motion & Interaction Design",
      "Web Accessibility (WCAG)",
      "Backend & API Design",
    ],
  },
};

/**
 * Featured projects. Configure `liveUrl` or `repoUrl` when available;
 * projects without a URL display "Coming Soon" automatically.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "jcr-cab",
    index: "01",
    title: "JCR Cab",
    summary:
      "A cab and travel website designed to showcase services and help customers make booking enquiries.",
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "Google APIs"],
    liveUrl: "https://www.jcrcab.com",
  },
  {
    id: "ncd-tempo-traveller",
    index: "02",
    title: "NCD Tempo Traveller",
    summary:
      "A website showcasing Tempo Traveller rental services, vehicle details, and travel-related information.",
    stack: ["WordPress", "Elementor", "ACF", "PHP"],
    liveUrl: "https://ncdtempotravellerhire.com",
  },
  {
    id: "jcr-holidays",
    index: "03",
    title: "JCR Holidays",
    summary:
      "A travel website showcasing holiday packages, tour experiences, and travel services.",
    stack: ["WordPress", "Traveler Theme", "Elementor"],
    liveUrl: "https://jcrholidays.com",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "vedanta-cairn",
    role: "Graduate Trainee – Digital HSE",
    company: "Vedanta Limited – Cairn Oil & Gas",
    duration: "June 2026 – Present",
    description: "Currently working in the Digital HSE domain.",
    isCurrent: true,
  },
  {
    id: "jcr-cab",
    role: "Web Developer",
    company: "JCR Cab",
    duration: "March 2025 – June 2026",
    description:
      "Worked on cab and travel websites using WordPress, PHP, JavaScript, MySQL, Google APIs, and custom website functionality.",
  },
  {
    id: "visam-solutions",
    role: "Web Developer",
    company: "Visam Solutions",
    duration: "September 2024 – February 2025",
    description: "Worked in web development.",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "mca-mbm",
    degree: "MCA",
    institution: "MBM University",
    duration: "2024 – 2026",
  },
  {
    id: "bca-jnvu",
    degree: "BCA",
    institution: "Jai Narain Vyas University",
    duration: "2021 – 2024",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-development",
    index: "01",
    title: "Modern Web Development",
    description:
      "Clean, maintainable websites built with Next.js, React, and TypeScript with structured, reusable components.",
    highlights: ["Next.js App Router", "Component Architecture", "Type-Safe Code"],
  },
  {
    id: "ui-craft",
    index: "02",
    title: "Responsive UI & Layout",
    description:
      "Thoughtful visual hierarchy and layouts tested across mobile, tablet, and desktop viewports.",
    highlights: ["Mobile-First Layouts", "Consistent Spacing", "Readable Typography"],
  },
  {
    id: "performance-accessibility",
    index: "03",
    title: "Accessibility & SEO Basics",
    description:
      "Semantic HTML landmarks, keyboard-friendly controls, high-contrast dark surfaces, and clean metadata.",
    highlights: ["Semantic Markup", "Keyboard Navigation", "Metadata & Structure"],
  },
];
