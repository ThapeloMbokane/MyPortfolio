export type ProjectCategory = "All" | "Full-Stack" | "Backend & APIs" | "Hackathons & Mobile";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  badge?: string;
  summary: string;
  problemSolution: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoNote?: string;
  featured: boolean;
}

export interface HackathonItem {
  name: string;
  project?: string;
  highlight: string;
  year: string;
  award?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
  badge: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: {
    name: string;
    iconKey: string;
    level: string;
  }[];
}

export const PROFILE = {
  brandName: "Thapelo Mbokane",
  fullName: "Thapelo Mbokane",
  greeting: "Hey there! 👋 I am",
  role: "Full-Stack & Software Developer",
  headlineShort: "Full-Stack & Junior Software Developer",
  bio: "Building high-performance, scalable web and mobile applications with React, Next.js, TypeScript, Spring Boot, and cloud-native infrastructure. Turning complex operational problems into reliable digital systems.",
  location: "Gauteng, South Africa",
  email: "mbokanethapelo011@gmail.com",
  github: "https://github.com/ThapeloMbokane",
  linkedin: "https://www.linkedin.com/in/thapelo-mbokane-6751b9229",
  resumePdfPath: process.env.NEXT_PUBLIC_RESUME_PDF_PATH || "/resume/Thapelo-Mbokane-Resume.pdf",
};

export const HERO_TECH_BADGES = [
  { name: "React", iconKey: "react" },
  { name: "Next.js", iconKey: "nextjs" },
  { name: "TypeScript", iconKey: "typescript" },
  { name: "Spring Boot", iconKey: "springboot" },
  { name: "Node.js", iconKey: "nodejs" },
  { name: "Tailwind CSS", iconKey: "tailwind" },
  { name: "Prisma", iconKey: "prisma" },
  { name: "PostgreSQL", iconKey: "postgresql" },
  { name: "Docker", iconKey: "docker" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    subtitle: "Responsive interfaces, component systems & mobile apps",
    accent: "from-violet-500/20 to-indigo-500/10",
    skills: [
      { name: "React", iconKey: "react", level: "Core" },
      { name: "Next.js (App Router)", iconKey: "nextjs", level: "Core" },
      { name: "TypeScript", iconKey: "typescript", level: "Core" },
      { name: "Tailwind CSS", iconKey: "tailwind", level: "Core" },
      { name: "Vue.js", iconKey: "vue", level: "Proficient" },
      { name: "Flutter / Mobile APK", iconKey: "flutter", level: "Applied" },
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    subtitle: "Secure services, auth flows & local payment gateways",
    accent: "from-purple-500/20 to-fuchsia-500/10",
    skills: [
      { name: "Java & Spring Boot", iconKey: "springboot", level: "Core" },
      { name: "C# / .NET", iconKey: "csharp", level: "Proficient" },
      { name: "Python & Flask", iconKey: "python", level: "Core" },
      { name: "Node.js & REST APIs", iconKey: "nodejs", level: "Core" },
      { name: "JWT & Firebase Auth", iconKey: "firebase", level: "Core" },
      { name: "PayFast / SnapScan / MoMo", iconKey: "payments", level: "Integrated" },
    ],
  },
  {
    id: "databases-orm",
    title: "Databases & ORM",
    subtitle: "Relational schema design, migrations & cloud Postgres",
    accent: "from-indigo-500/20 to-blue-500/10",
    skills: [
      { name: "PostgreSQL (Neon / Supabase)", iconKey: "postgresql", level: "Core" },
      { name: "MySQL", iconKey: "mysql", level: "Core" },
      { name: "Prisma ORM", iconKey: "prisma", level: "Core" },
      { name: "Flyway Migrations", iconKey: "flyway", level: "Applied" },
      { name: "Flask-SQLAlchemy", iconKey: "python", level: "Proficient" },
    ],
  },
  {
    id: "devops-cloud",
    title: "DevOps, Cloud & Tools",
    subtitle: "Containerized deployments, Linux servers & automation",
    accent: "from-violet-500/20 to-cyan-500/10",
    skills: [
      { name: "Docker & Compose", iconKey: "docker", level: "Core" },
      { name: "Linux & Huawei Server", iconKey: "linux", level: "Production" },
      { name: "Vercel & Serverless Cron", iconKey: "vercel", level: "Core" },
      { name: "Render Cloud", iconKey: "render", level: "Applied" },
      { name: "Git & GitHub", iconKey: "github", level: "Core" },
      { name: "VS Code & PowerShell", iconKey: "terminal", level: "Daily" },
    ],
  },
];

export const CREATIVE_MEDIA_CATEGORY: SkillCategory = {
  id: "creative-media",
  title: "Creative & Media Production",
  subtitle: "Live event videography, framing, editing & post-production",
  accent: "from-fuchsia-500/20 to-violet-500/10",
  skills: [
    { name: "Videography", iconKey: "videography", level: "Active" },
    { name: "Camera Operation & Framing", iconKey: "camera", level: "Live Events" },
    { name: "Video Editing & Color Grading", iconKey: "editing", level: "Post-Prod" },
    { name: "Multi-Shot Media Coordination", iconKey: "production", level: "Team" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "municipal-bus-portal",
    title: "Municipal Bus Application",
    subtitle: "City of Ekurhuleni Bus Tracking System (Web Admin Portal)",
    category: "Full-Stack",
    badge: "Enterprise / Municipal",
    summary:
      "Web administration portal for municipal transit operations with live fleet oversight, audit logging, and real-time operational alerts.",
    problemSolution:
      "Centralized disparate bus monitoring workflows into a single TypeScript-backed portal containerized with Docker for reliable Linux server hosting.",
    features: [
      "Real-time in-app notification stream for dispatch and route updates",
      "Comprehensive audit trail subsystem tracking admin actions and state changes",
      "Containerized deployment using Docker on a Linux-based Huawei server",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL", "Docker", "Linux"],
    githubUrl: "https://github.com/ThapeloMbokane",
    demoNote: "Enterprise municipal portal — source & walkthrough available on request",
    featured: true,
  },
  {
    id: "ecowash",
    title: "EcoWash",
    subtitle: "Timezone-Aware Vehicle-Wash Booking Platform",
    category: "Full-Stack",
    badge: "Production SaaS",
    summary:
      "Full-stack vehicle-wash scheduling platform built for South African operations with automated email reminders and serverless cron workflows.",
    problemSolution:
      "Eliminated booking conflicts and missed appointments through Africa/Johannesburg timezone-normalized slots and automated Vercel cron reminders.",
    features: [
      "Africa/Johannesburg timezone-aware booking and slot availability engine",
      "Automated Gmail SMTP booking confirmations and status notifications",
      "Vercel serverless cron jobs for scheduled reminders and lifecycle cleanup",
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "Vercel Cron", "SMTP"],
    githubUrl: "https://github.com/ThapeloMbokane",
    liveUrl: "https://github.com/ThapeloMbokane",
    featured: true,
  },
  {
    id: "momo-move",
    title: "MoMo-Move",
    subtitle: "E-Hailing App with Mobile Money Payments",
    category: "Hackathons & Mobile",
    badge: "🏆 Best UI Design Winner",
    summary:
      "E-hailing mobile and web experience integrating cashless mobile money payments, designed and prototyped for seamless commuter journeys.",
    problemSolution:
      "Addressed commuter friction in cash-heavy transit by pairing a clean ride-hailing UI with native Mobile Money checkout.",
    features: [
      "Won Best UI Design at the MTN MoMo Hackathon (awarded an Entelect gaming laptop)",
      "End-to-end ride booking flow with Mobile Money payment integration",
      "High-contrast commuter-first interface built under hackathon time pressure",
    ],
    techStack: ["Mobile UI", "React / Next.js", "TypeScript", "MoMo API", "REST API"],
    githubUrl: "https://github.com/ThapeloMbokane",
    demoNote: "MTN MoMo Hackathon Award Winner",
    featured: true,
  },
  {
    id: "starchem",
    title: "StarChem",
    subtitle: "Business Network & Chemical Order Management",
    category: "Full-Stack",
    badge: "B2B Platform",
    summary:
      "B2B chemical supply network and order management application streamlining stock requests, field agent orders, and compliance audit logs.",
    problemSolution:
      "Replaced manual spreadsheet order tracking with structured stock request workflows, role-aware agent ordering, and traceable audit histories.",
    features: [
      "Chemical stock request lifecycle and agent order fulfillment tracking",
      "Structured audit logging across order approvals and inventory adjustments",
      "Fast cloud deployment on Vercel with responsive operations dashboard",
    ],
    techStack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Vercel"],
    githubUrl: "https://github.com/ThapeloMbokane",
    featured: true,
  },
  {
    id: "farm2city-smartpantry",
    title: "farm2city-backend & SmartPantryManager",
    subtitle: "Spring Boot Commerce & Pantry Ecosystem",
    category: "Backend & APIs",
    badge: "FinTech & Commerce",
    summary:
      "Robust Java Spring Boot backend powering agricultural marketplace transactions alongside SmartPantryManager inventory workflows.",
    problemSolution:
      "Unified multi-provider South African digital payments (PayFast & SnapScan) behind Firebase JWT-authenticated Spring Boot REST APIs.",
    features: [
      "Firebase JWT authentication and role-based endpoint security",
      "PayFast and SnapScan payment gateway webhook & checkout integration",
      "Versioned relational database schemas and SmartPantryManager integration",
    ],
    techStack: ["Java", "Spring Boot", "Firebase Auth", "JWT", "PayFast", "SnapScan", "PostgreSQL"],
    githubUrl: "https://github.com/ThapeloMbokane",
    featured: true,
  },
  {
    id: "natifine-sa",
    title: "NatiFine SA",
    subtitle: "Online Traffic Fine Management System",
    category: "Backend & APIs",
    badge: "GovTech / Civic",
    summary:
      "Civic traffic fine lookup and management web application built with Python Flask and PostgreSQL for transparent fine viewing and alerts.",
    problemSolution:
      "Simplified checking outstanding traffic infringements with centralized PostgreSQL records and automated SMTP email notifications.",
    features: [
      "Online traffic fine lookup, status tracking, and driver record management",
      "Flask-SQLAlchemy data models backed by PostgreSQL",
      "Automated SMTP email notifications for fine updates and notices",
    ],
    techStack: ["Python", "Flask", "Flask-SQLAlchemy", "PostgreSQL", "SMTP"],
    githubUrl: "https://github.com/ThapeloMbokane",
    featured: true,
  },
  {
    id: "eventflow",
    title: "EventFlow",
    subtitle: "Event Ticketing & Discovery Application",
    category: "Full-Stack",
    badge: "Cloud Deployed",
    summary:
      "Event discovery and ticketing platform featuring automated order confirmations and persistent PostgreSQL ticket ledgers.",
    problemSolution:
      "Delivered a reliable end-to-end event registration and automated ticket confirmation flow deployed on Render.",
    features: [
      "Event discovery catalog with real-time ticket availability",
      "Automated order confirmation workflow on successful booking",
      "PostgreSQL persistence and production hosting on Render",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Render"],
    githubUrl: "https://github.com/ThapeloMbokane",
    featured: true,
  },
  {
    id: "foundational-systems",
    title: "Academic & Core Systems Archive",
    subtitle: "Pre-academicManagementSystem & Java-BankTransactSystem",
    category: "Backend & APIs",
    badge: "Open Source Repos",
    summary:
      "Foundational GitHub repositories demonstrating core OOP, relational data handling, and desktop/web management patterns.",
    problemSolution:
      "Built early academic and banking transaction workflows in Java and web technologies as building blocks toward enterprise software engineering.",
    features: [
      "Pre-academicManagementSystem: Primary school learner records & academic workflow",
      "Java-BankTransactSystem: Core banking transaction simulation & account ledger logic",
    ],
    techStack: ["Java", "HTML5", "CSS3", "JavaScript", "Git"],
    githubUrl: "https://github.com/ThapeloMbokane/Pre-academicManagementSystem",
    liveUrl: "https://github.com/ThapeloMbokane/Java-BankTransactSystem",
    featured: false,
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    name: "MTN MoMo Hackathon",
    project: "MoMo-Move",
    highlight: "Built an e-hailing platform with Mobile Money payment integration.",
    year: "Winner",
    award: "Best UI Design (Entelect Gaming Laptop)",
  },
  {
    name: "Geekulcha Annual Hackathon 2026",
    highlight: "Rapid civic & community innovation sprint in South Africa.",
    year: "2026",
  },
  {
    name: "Entelect Hack Community Cup",
    highlight: "Competitive software engineering & architecture challenge.",
    year: "Community Cup",
  },
  {
    name: "NEMISA Digital Innovation Discothon",
    highlight: "Digital inclusion and public-sector problem solving.",
    year: "Discothon",
  },
  {
    name: "Google Cloud & Gemini Buildathon",
    highlight: "AI-assisted cloud application prototyping with Gemini.",
    year: "Buildathon",
  },
  {
    name: "NASA Space Apps Challenge Pretoria",
    highlight: "Global space & earth-data rapid engineering hackathon.",
    year: "Pretoria",
  },
  {
    name: "HackSecure Innovation Challenge",
    highlight: "Security-first software and resilient systems challenge.",
    year: "Challenge",
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Junior Software Developer",
    company: "Idol Consulting Firm",
    period: "3+ Years Tenure (Started as Intern)",
    type: "Full-Time / Progression from Intern",
    location: "South Africa",
    highlights: [
      "Progressed from Software Intern to Junior Software Developer across 3+ years of continuous delivery.",
      "Contributed to core company software products across web portals, backend services, and mobile builds.",
      "Built and packaged an Android APK product capability demonstrated live at an official company function.",
      "Collaborated across full-stack TypeScript/React portals, containerized Linux deployments, and relational databases.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Java / Spring Boot", "Docker", "Android APK", "MySQL / PostgreSQL"],
  },
  {
    role: "Junior Web Developer (prev. IT Intern)",
    company: "TechnoChange Solutions Pty Ltd",
    period: "Prior Experience",
    type: "Internship → Junior Web Developer",
    location: "South Africa",
    highlights: [
      "Started as an IT Intern supporting technical operations, systems troubleshooting, and web tooling.",
      "Promoted to Junior Web Developer, building and maintaining client-facing web interfaces and backend integrations.",
      "Strengthened foundational practices in version control, responsive UI design, and production issue resolution.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Web Development", "IT Support", "Git"],
  },
];

export const VOLUNTEER_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Media Team Videographer (Volunteer)",
    company: "Change Bible Church",
    period: "Present",
    type: "Volunteer",
    location: "South Africa",
    highlights: [
      "Capture, frame, and record live services, sermons, special events, and church moments on camera.",
      "Collaborate with the church media and production team to coordinate shots, lighting/stage awareness, and smooth event coverage.",
      "Edit, color-grade, and prepare video clips/recaps for services, announcements, and digital/social channels.",
    ],
    technologies: [
      "Videography",
      "Camera Operation",
      "Shot Composition",
      "Video Editing",
      "Color Grading",
      "Live Production",
    ],
  },
];

export const EDUCATION_CREDENTIALS: EducationItem[] = [
  {
    title: "Diploma in Computer Science",
    institution: "Tshwane University of Technology (TUT)",
    period: "Feb 2020 – Oct 2026 • Graduated Dec 2, 2026",
    detail:
      "Comprehensive computer science curriculum covering algorithms, software engineering, databases, web systems, and distributed architectures.",
    badge: "Graduated Dec 2026",
  },
  {
    title: "Amazon Junior Software Developer Professional Certificate",
    institution: "Coursera (Amazon)",
    period: "Issued Sept 15, 2025",
    detail:
      "Industry-recognized professional credential covering Java software development, data structures, SDLC best practices, database access, and full-stack application engineering.",
    badge: "Professional Cert",
  },
  {
    title: "Senior Certificate (Matric)",
    institution: "Landulwazi Comprehensive School",
    period: "Completed",
    detail: "Secondary education foundation leading into university studies in Computer Science.",
    badge: "Secondary",
  },
];
