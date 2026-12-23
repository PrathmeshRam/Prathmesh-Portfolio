export type ProjectCategory = "Systems & C" | "AI & DSP" | "Full-Stack";

export type TimelineCategory =
  | "Experience"
  | "Hackathon"
  | "Award"
  | "Certification";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "youtube";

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
    | "Databases"
    | "Tools & Platforms";
  icon: "languages" | "frameworks" | "databases" | "tools";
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
 * Central configuration file for Prathmesh Ram's portfolio.
 * Edit values here to update text, links, projects, skills, and timeline items
 * across the entire site without touching component code.
 */
export const PROFILE: ProfileData = {
  name: "Prathmesh Ram",
  monogram: "PR",
  roleHeadline: "Software Engineer · C & Systems · AI & DSP",
  headlineTags: ["C & Systems", "AI & ML", "Signal Processing", "Full-Stack"],
  intro:
    "I engineer low-latency systems software, signal-processing pipelines, and practical AI applications—bridging hardware-aware C/C++ foundations with clean, modern web interfaces.",
  availabilityLabel: "Open to Internships & SWE Roles",
  location: "India · Remote Friendly",
  resumeUrl: "/resume.pdf",
  avatarSrc: "/images/profile.jpg",
  avatarAlt: "Portrait of Prathmesh Ram",
  publicEmail: null,
  copyrightName: "Prathmesh Ram",
  siteDescription:
    "Personal portfolio of Prathmesh Ram — Software Engineer focused on C & Systems programming, AI, Digital Signal Processing (DSP), and full-stack web engineering.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_QUICK_FACTS: QuickFact[] = [
  { label: "Focus", value: "Systems, AI & DSP" },
  { label: "Core Stack", value: "C / C++ · Python · TS" },
  { label: "Based In", value: "India (IST · UTC+5:30)" },
  { label: "Status", value: "Open to Collaborate" },
];

export const ABOUT_CARDS: AboutCard[] = [
  {
    id: "education",
    icon: "education",
    title: "Education",
    summary:
      "B.Tech in Computer Science / Electronics & Communication (sample—update with your degree, university, and graduation year).",
    highlights: [
      "Core coursework: Data Structures, OS, Computer Networks & Signals",
      "Hands-on labs in embedded C, algorithms, and numerical computing",
      "Expected Graduation: 2027 (placeholder)",
    ],
    isSample: true,
  },
  {
    id: "interests",
    icon: "interests",
    title: "Technical Interests",
    summary:
      "Curious about everything between raw memory buffers and intelligent user-facing systems.",
    highlights: [
      "Deterministic, cache-friendly systems programming in C & C++",
      "Real-time audio filtering, FFT pipelines & spectral analysis",
      "Edge AI inference, model quantization & applied machine learning",
    ],
  },
  {
    id: "specializations",
    icon: "specializations",
    title: "Specializations",
    summary:
      "Turning math-heavy signal and systems ideas into maintainable, benchmarked software.",
    highlights: [
      "Low-level memory management, concurrency & POSIX tooling",
      "Digital Signal Processing (FIR/IIR filters, STFT, MFCC features)",
      "Full-stack engineering with Next.js, TypeScript & REST APIs",
    ],
  },
  {
    id: "goals",
    icon: "goals",
    title: "Career Goals",
    summary:
      "Seeking impactful software, systems, or AI/DSP engineering roles where performance and reliability matter.",
    highlights: [
      "Ship production systems that run fast under real constraints",
      "Collaborate with strong engineering mentors on open-source & R&D",
      "Keep documenting experiments, benchmarks, and technical learnings",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    icon: "languages",
    description:
      "Low-level systems precision paired with expressive scripting and typed web development.",
    skills: [
      { name: "C", focus: "Systems & DSP" },
      { name: "C++", focus: "Performance" },
      { name: "Python", focus: "AI & Signal" },
      { name: "TypeScript", focus: "Full-Stack" },
      { name: "JavaScript", focus: "Web" },
      { name: "SQL", focus: "Queries" },
      { name: "MATLAB", focus: "Modeling" },
    ],
  },
  {
    id: "frameworks",
    category: "Frameworks & Libraries",
    icon: "frameworks",
    description:
      "Libraries used for neural models, spectral math, APIs, and responsive interfaces.",
    skills: [
      { name: "Next.js", focus: "App Router" },
      { name: "React", focus: "UI" },
      { name: "Tailwind CSS", focus: "Styling" },
      { name: "PyTorch", focus: "Deep Learning" },
      { name: "NumPy & SciPy", focus: "DSP & Math" },
      { name: "FastAPI", focus: "APIs" },
      { name: "ONNX Runtime", focus: "Inference" },
      { name: "Web Audio API", focus: "Real-Time Audio" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    icon: "databases",
    description:
      "Relational and lightweight storage systems for application state and telemetry logs.",
    skills: [
      { name: "PostgreSQL", focus: "Relational" },
      { name: "SQLite", focus: "Embedded" },
      { name: "Redis", focus: "Caching" },
      { name: "MongoDB", focus: "Document" },
    ],
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    icon: "tools",
    description:
      "Daily workflow essentials for compiling, profiling, version control, and deployment.",
    skills: [
      { name: "Git & GitHub", focus: "VCS & CI" },
      { name: "Linux / POSIX", focus: "Runtime" },
      { name: "GCC / Clang & CMake", focus: "Build" },
      { name: "GDB & Valgrind", focus: "Debugging" },
      { name: "Docker", focus: "Containers" },
      { name: "Vercel", focus: "Hosting" },
      { name: "VS Code", focus: "Editor" },
      { name: "Postman", focus: "API Testing" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dsp-noise-suppressor",
    title: "Real-Time Audio DSP Noise Suppressor",
    category: "AI & DSP",
    year: "2026",
    tagline:
      "Low-latency spectral subtraction and adaptive Wiener filtering written in pure C with an interactive browser demo.",
    description:
      "Sample project showcasing a portable C99 noise-suppression engine designed to suppress stationary background noise in 16 kHz voice streams with minimal CPU overhead and zero dynamic heap allocation inside the audio callback.",
    imageSrc: "/images/project-dsp.jpg",
    imageAlt:
      "Abstract spectral waveform transitioning from noisy signal to clean harmonic wave",
    problemSolved:
      "Generic browser and embedded voice pipelines often rely on heavy neural models that add latency or exceed tight memory budgets on low-power devices.",
    contribution:
      "Architected the ring buffer, Hann-windowed STFT/ISTFT pipeline, noise-floor estimator, and overlap-add synthesis loop in C, then wrapped it for live comparison.",
    highlights: [
      "Fixed-size arena buffers keep the real-time callback lock-free and allocation-free.",
      "Benchmark harness measures SNR improvement, frame jitter, and CPU usage per 10 ms frame.",
      "Configurable suppression floor and voice-activity smoothing parameters.",
    ],
    techStack: ["C99", "FFTW / KissFFT", "DSP", "CMake", "WebAssembly"],
    githubUrl: "https://github.com/prathmeshram/dsp-noise-suppressor",
    demoUrl: "https://example.com/dsp-noise-suppressor-demo",
    isSample: true,
  },
  {
    id: "lsm-kv-engine",
    title: "MiniLSM Key-Value Storage Engine",
    category: "Systems & C",
    year: "2025",
    tagline:
      "Crash-safe embedded key-value store featuring a Write-Ahead Log, skip-list MemTable, and leveled compaction.",
    description:
      "Sample systems project implementing the core write and read paths of a Log-Structured Merge-Tree (LSM) storage engine from scratch in C to explore durability, fsync trade-offs, and disk amplification.",
    imageSrc: "/images/project-kv.jpg",
    imageAlt:
      "Isometric stacked memory tiers and sorted storage conduits representing an LSM-tree engine",
    problemSolved:
      "Random disk updates degrade write throughput in naive flat-file stores and risk silent corruption when a process crashes mid-write.",
    contribution:
      "Implemented append-only CRC32-checked WAL recovery, in-memory sorted MemTable flushing to immutable SSTables, sparse index binary search, and Bloom filter lookups.",
    highlights: [
      "Detects and truncates partial tail records automatically during crash recovery.",
      "Includes unit tests and synthetic sequential vs. random workload benchmarks.",
      "Zero external runtime dependencies beyond the C standard library and POSIX I/O.",
    ],
    techStack: ["C", "POSIX I/O", "LSM-Tree", "CMake", "Valgrind"],
    githubUrl: "https://github.com/prathmeshram/minilsm-kv",
    demoUrl: null,
    isSample: true,
  },
  {
    id: "speech-command-edge",
    title: "Edge Speech Command Classifier",
    category: "AI & DSP",
    year: "2025",
    tagline:
      "Compact convolutional keyword spotter combining MFCC feature extraction with INT8 ONNX inference.",
    description:
      "Sample AI/DSP project pairing classical acoustic feature extraction with a lightweight PyTorch CNN exported to ONNX Runtime for fast CPU-only classification of short spoken commands.",
    imageSrc: "/images/project-speech.jpg",
    imageAlt:
      "Glowing acoustic mel-spectrogram grid flowing through delicate geometric neural layers",
    problemSolved:
      "Deploying large transformer audio models on laptops or edge boards is slow, power-hungry, and often overkill for fixed command vocabularies.",
    contribution:
      "Built the data augmentation pipeline (noise mixing, time shifts), designed the depthwise-separable CNN, quantized weights to INT8, and exposed an inference API via FastAPI.",
    highlights: [
      "Deterministic MFCC extraction keeps training and serving features strictly aligned.",
      "Quantized ONNX artifact drastically cuts footprint compared to the FP32 checkpoint.",
      "Evaluation notebook tracks confusion matrices and false-trigger rates.",
    ],
    techStack: ["Python", "PyTorch", "NumPy", "ONNX Runtime", "FastAPI"],
    githubUrl: "https://github.com/prathmeshram/edge-speech-commands",
    demoUrl: null,
    isSample: true,
  },
  {
    id: "signalbench-web",
    title: "SignalBench Web Analyzer",
    category: "Full-Stack",
    year: "2026",
    tagline:
      "Browser-based waveform generator, FFT spectrum viewer, and digital filter sandbox built with Next.js.",
    description:
      "Sample full-stack tool that lets students and engineers synthesize composite tones, inject Gaussian noise, tune window functions, and inspect time/frequency responses side by side.",
    imageSrc: "/images/project-signalbench.jpg",
    imageAlt:
      "Sleek dark oscilloscope frames displaying glowing phase-locked sine traces and spectrum bars",
    problemSolved:
      "Quickly verifying aliasing, spectral leakage, or window trade-offs usually requires launching heavy desktop environments like MATLAB for simple checks.",
    contribution:
      "Designed the responsive dark/light UI, implemented real-time Canvas rendering tied to the Web Audio API, and structured presets for instant shareable experiments.",
    highlights: [
      "Smooth 60 fps oscilloscope and log-magnitude FFT spectrum views.",
      "Preset waveforms for inspecting Hann, Hamming, and rectangular window leakage.",
      "Keyboard-accessible controls with zero backend required for local analysis.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web Audio API", "Canvas"],
    githubUrl: "https://github.com/prathmeshram/signalbench-web",
    demoUrl: "https://example.com/signalbench-demo",
    isSample: true,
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
 * Update every `url` below with your real profile URL before deploying.
 * All links open in a new tab with `rel="noopener noreferrer"`.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@prathmeshram",
    description: "Open-source repositories, C/Systems labs, and DSP experiments.",
    url: "https://github.com/prathmeshram",
    isSample: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/prathmeshram",
    description: "Professional background, experience timeline, and direct networking.",
    url: "https://www.linkedin.com/in/prathmeshram",
    isSample: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@prathmeshram",
    description: "Behind-the-scenes build snapshots, campus life, and creative posts.",
    url: "https://www.instagram.com/prathmeshram",
    isSample: true,
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@prathmeshram",
    description: "Short notes on systems engineering, AI papers, and daily dev logs.",
    url: "https://x.com/prathmeshram",
    isSample: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@prathmeshram",
    description: "Project demos, signal-processing walkthroughs, and coding breakdowns.",
    url: "https://www.youtube.com/@prathmeshram",
    isSample: true,
  },
];
