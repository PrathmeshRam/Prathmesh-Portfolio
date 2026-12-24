export type ProjectCategory = "Full-Stack";

export type TimelineCategory =
  | "Experience"
  | "Hackathon"
  | "Award"
  | "Certification";

export type SocialPlatform = "github" | "linkedin";

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface ProfileData {
  name: string;
  monogram: string;
  roleHeadline: string;
  headlineTags: string[];
  intro: string;
  availabilityLabel: string;
  location: string;
  resumeUrl: string;
  /**
   * Drop your portrait into `public/images/profile.jpg` (square or 4:5 works best)
   * and set `avatarSrc: "/images/profile.jpg"`. Leave `null` to show the styled PR slot.
   */
  avatarSrc: string | null;
  avatarAlt: string;
  /**
   * Optional public email displayed in the Contact section.
   * Leave `null` to keep your email private behind the Contact Form.
   */
  publicEmail: string | null;
  copyrightName: string;
  siteDescription: string;
}

export interface AboutCard {
  id: string;
  icon: "education" | "interests" | "specializations" | "goals";
  title: string;
  summary: string;
  highlights: string[];
  isSample?: boolean;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface SkillItem {
  name: string;
  focus?: string;
}

export interface SkillGroup {
  id: string;
  category:
    | "Languages"
    | "Frameworks & Libraries"
    | "Machine Learning"
    | "BI, Analytics & Tools";
  icon: "languages" | "frameworks" | "ml" | "tools";
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  problemSolved: string;
  contribution: string;
  highlights: string[];
  techStack: string[];
  /** Leave empty string (`""`) when no public repo link is attached yet. */
  githubUrl: string;
  /**
   * Leave `null` (or empty string) when no live deployment exists —
   * the Live Demo button is hidden cleanly from both card and modal.
   */
  demoUrl: string | null;
  /** Flags clearly marked sample data so you remember to swap in real projects. */
  isSample: boolean;
}

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  credentialUrl?: string | null;
  isSample: boolean;
}

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  description: string;
  url: string;
  isSample?: boolean;
}

/**
 * Central configuration file for Prathmesh Ram Pasupuleti's portfolio.
 * Edit values here to update text, links, projects, skills, and timeline items
 * across the entire site without touching component code.
 */
export const PROFILE: ProfileData = {
  name: "Prathmesh Ram Pasupuleti",
  monogram: "PR",
  roleHeadline: "AI Engineer · Data Analyst · Software Developer",
  headlineTags: [
    "AI & ML",
    "Data Analytics",
    "Full-Stack",
    "Cloud Computing",
  ],
  intro:
    "I build practical machine learning models, data analytics solutions, and full-stack web applications—combining strong Python and C foundations with React, Django, and BI tools like Power BI and Tableau.",
  availabilityLabel: "Open to Internships & SWE Roles",
  location: "India · Remote Friendly",
  resumeUrl: "/resume.pdf",
  avatarSrc: "/images/profile.jpg",
  avatarAlt: "Portrait of Prathmesh Ram Pasupuleti",
  publicEmail: null,
  copyrightName: "Prathmesh Ram Pasupuleti",
  siteDescription:
    "Personal portfolio of Prathmesh Ram Pasupuleti — AI Engineer, Data Analyst, and Software Developer focused on Machine Learning, Data Analytics, Cloud Computing, and full-stack web applications.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_QUICK_FACTS: QuickFact[] = [
  { label: "Focus", value: "AI, Data & Full-Stack" },
  { label: "Core Stack", value: "Python · C · React · Django" },
  { label: "Based In", value: "India (IST · UTC+5:30)" },
  { label: "Status", value: "Open to Collaborate" },
];

export const ABOUT_CARDS: AboutCard[] = [
  {
    id: "education",
    icon: "education",
    title: "Education",
    summary:
      "B.Tech in Computer and Communication Engineering at Amrita Vishwa Vidyapeetham, Chennai (2022–2026).",
    highlights: [
      "Amrita Vishwa Vidyapeetham, Chennai — B.Tech in Computer and Communication Engineering (2022–2026)",
      "FIITJEE International Campus — Senior Secondary Board of Intermediate Education (2020–2022)",
      "Akshara Vidyalaya, Nellore — Secondary State Board (2018–2020)",
    ],
    isSample: false,
  },
  {
    id: "interests",
    icon: "interests",
    title: "Technical Interests",
    summary:
      "Exploring the intersection of intelligent models, actionable data analytics, and reliable software systems.",
    highlights: [
      "Artificial Intelligence, Machine Learning & Data Preprocessing",
      "Data Analytics, visualization & BI tools (Power BI, Tableau)",
      "Software development & scalable Cloud Computing architectures",
    ],
  },
  {
    id: "specializations",
    icon: "specializations",
    title: "Specializations",
    summary:
      "Turning data-driven ideas and backend logic into clean, reliable, and user-facing applications.",
    highlights: [
      "Machine learning workflows: supervised learning, preprocessing & model training",
      "Python data stack with NumPy, pandas & Matplotlib",
      "Full-stack web development with React, Django & Django REST Framework",
    ],
  },
  {
    id: "goals",
    icon: "goals",
    title: "Career Goals",
    summary:
      "Seeking impactful opportunities as an AI Engineer, Data Analyst, or Software Developer where I can build real-world solutions.",
    highlights: [
      "Build production-ready AI, data, and full-stack software systems",
      "Grow in cloud computing, backend architecture, and analytics",
      "Collaborate with strong engineering teams on meaningful projects",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    icon: "languages",
    description:
      "Core programming languages for data analysis, machine learning, and software development.",
    skills: [
      { name: "Python", focus: "AI, Data & Backend" },
      { name: "C", focus: "Foundations & Logic" },
    ],
  },
  {
    id: "frameworks",
    category: "Frameworks & Libraries",
    icon: "frameworks",
    description:
      "Libraries and frameworks used for data manipulation, visualization, and full-stack web applications.",
    skills: [
      { name: "NumPy", focus: "Numerical Computing" },
      { name: "pandas", focus: "Data Analysis" },
      { name: "Matplotlib", focus: "Data Visualization" },
      { name: "React", focus: "Frontend UI" },
      { name: "Django", focus: "Backend Framework" },
      { name: "Django REST Framework", focus: "REST APIs" },
    ],
  },
  {
    id: "ml",
    category: "Machine Learning",
    icon: "ml",
    description:
      "Core ML concepts and workflows for preparing data and building predictive models.",
    skills: [
      { name: "Supervised Learning", focus: "Classification & Regression" },
      { name: "Data Preprocessing", focus: "Cleaning & Feature Prep" },
      { name: "Model Training", focus: "Evaluation & Tuning" },
    ],
  },
  {
    id: "tools",
    category: "BI, Analytics & Tools",
    icon: "tools",
    description:
      "Business intelligence, version control, and deployment tools used across my projects.",
    skills: [
      { name: "Power BI", focus: "Dashboards & Reporting" },
      { name: "Tableau", focus: "Visual Analytics" },
      { name: "Git & GitHub", focus: "Version Control" },
      { name: "Vercel", focus: "Web Hosting" },
      { name: "VS Code", focus: "Code Editor" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "track-vision",
    title: "Track Vision: Real-Time Attendance with Secure Logging",
    category: "Full-Stack",
    year: "2026",
    tagline:
      "QR-based real-time attendance system supporting students, instructors, and administrators with secure logging and role-based access control.",
    description:
      "A full-stack QR-based real-time attendance system supporting students, instructors, and administrators with secure session logging, authentication, and role-based access control.",
    imageSrc: "/images/project-trackvision.jpg",
    imageAlt:
      "Glowing QR code matrix with scan line, security shield, and real-time attendance dashboard cards representing Track Vision",
    problemSolved:
      "Manual attendance tracking is slow, error-prone, and vulnerable to proxy entries, lacking secure logging and centralized role management.",
    contribution:
      "Built a React frontend with authentication and role-based access control, implemented Django and Django REST Framework APIs for attendance logging and session validation, and designed the backend architecture for reliable data synchronization and secure record storage.",
    highlights: [
      "Developing a QR-based attendance system supporting multiple roles including students, instructors, and administrators.",
      "Built a React frontend with authentication and role-based access control for managing attendance sessions.",
      "Implemented REST APIs using Django and Django REST Framework for attendance logging and session validation.",
      "Designed backend architecture ensuring reliable data synchronization and secure record storage.",
    ],
    techStack: [
      "React",
      "Django",
      "Django REST Framework",
      "REST APIs",
      "RBAC",
      "QR Code",
    ],
    githubUrl: "",
    demoUrl: null,
    isSample: false,
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: "exp-internship-sample",
    category: "Experience",
    title: "Software Engineering Intern (Sample Entry)",
    organization: "Your Company / Research Lab",
    period: "May 2026 – Jul 2026",
    location: "Remote / Hybrid",
    summary:
      "Replace this placeholder with your real internship or project role. Highlight concrete engineering deliverables and measurable outcomes.",
    highlights: [
      "Built and benchmarked core C/Python data-processing modules reducing latency.",
      "Added automated unit tests and CI checks to catch regressions before merge.",
      "Collaborated across code reviews, design specs, and weekly sprint demos.",
    ],
    isSample: true,
  },
  {
    id: "exp-hackathon-sample",
    category: "Hackathon",
    title: "National Systems & AI Hackathon — Finalist (Sample)",
    organization: "Hackathon Organizer Name",
    period: "Feb 2026",
    location: "India",
    summary:
      "Built a working real-time audio analysis prototype in 36 hours alongside a 4-member team.",
    highlights: [
      "Led signal-preprocessing pipeline and live demo integration.",
      "Presented architecture trade-offs and live latency metrics to judges.",
    ],
    isSample: true,
  },
  {
    id: "exp-award-sample",
    category: "Award",
    title: "Competitive Programming / Technical Competition (Sample)",
    organization: "University Tech Fest",
    period: "Oct 2025",
    location: "Campus / Online",
    summary:
      "Placeholder for top-ranking contest results, dean's list honors, scholarships, or open-source recognition.",
    highlights: [
      "Solved algorithmic problems under strict time and memory constraints.",
      "Mentored junior peers on C pointers, complexity analysis, and debugging.",
    ],
    isSample: true,
  },
  {
    id: "exp-cert-sample-1",
    category: "Certification",
    title: "Machine Learning Specialization (Sample)",
    organization: "Coursera / DeepLearning.AI",
    period: "2025",
    summary:
      "Replace with your verified certificate issuer, completion year, and credential link.",
    highlights: [
      "Covered supervised learning, neural networks, optimization, and evaluation.",
    ],
    credentialUrl: null,
    isSample: true,
  },
  {
    id: "exp-cert-sample-2",
    category: "Certification",
    title: "Linux Systems & Embedded C Workshop (Sample)",
    organization: "Training Institute / Platform",
    period: "2024",
    summary:
      "Placeholder for hands-on systems, cloud, DSP, or database certifications.",
    highlights: [
      "Practiced memory profiling with Valgrind, Makefiles, and POSIX processes.",
    ],
    credentialUrl: null,
    isSample: true,
  },
];

/**
 * Central social profile links rendered across the Hero, Social section, Contact, and Footer.
 * All links open in a new tab with `rel="noopener noreferrer"`.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@PrathmeshRam",
    description:
      "Open-source repositories, machine learning projects, data analytics work, and full-stack web builds.",
    url: "https://github.com/PrathmeshRam",
    isSample: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/prathmesh-ram-2202953b5",
    description:
      "Professional background, academic profile, and direct networking.",
    url: "https://www.linkedin.com/in/prathmesh-ram-2202953b5/",
    isSample: false,
  },
];
