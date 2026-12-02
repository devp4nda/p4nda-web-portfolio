export interface FocusPillar {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface WorkingPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  summary: string;
}

export interface CredentialItem {
  badge: string;
  title: string;
  issuer: string;
  issued: string;
  detail: string;
}

export interface StackGroup {
  tier: string;
  items: string[];
}

export const PORTFOLIO_IDENTITY = {
  brand: "devp4nda",
  fullName: "Eduardo C. Catahuran Jr.",
  headline: "Software Engineer, AI-Workflow Engineer & CSIT Educator",
  location: "Tagum City, Davao del Norte, Philippines",
  timezone: "Remote · UTC+8",
  availability:
    "Open to remote, output-based roles (part-time or full-time) in AI-assisted workflows, software engineering, and technical documentation.",
  email: "ecatahuran12@gmail.com",
  githubHandle: "devp4nda",
  githubUrl: "https://github.com/devp4nda",
  repoVisibilityNote:
    "Public source repositories are available on GitHub for PhotoGrade, Brain Studio, Ciel, and supporting builds, while private institutional tools and the personal Second Brain vault remain closed-source.",
  heroSummary:
    "I design and build offline-first mobile and desktop applications, human-in-the-loop AI workflows, and documented academic operations tools—grounded in verified test runs rather than inflated claims.",
} as const;

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    code: "01 / AI WORKFLOWS",
    title: "AI-Assisted Systems & Knowledge Tools",
    summary:
      "Local-first workspaces, staged human-in-the-loop memory loops, and portable context packs that keep AI tools predictable and auditable.",
    deliverables: [
      "Markdown + Git knowledge bases with SHA conflict checks",
      "Multi-agent desktop orchestration and smart triage",
      "Automated PII/secret safety gates prior to commit",
    ],
  },
  {
    code: "02 / OPERATIONS",
    title: "Workflow & Document Automation",
    summary:
      "Deterministic validation pipelines that turn fragile spreadsheets and manual scheduling into reliable, auditable software workflows.",
    deliverables: [
      "Excel constraint validation and diagnostic auto-repair",
      "Batch .docx letter generation with PDF review previews",
      "Google Workspace slot gating with concurrency locks",
    ],
  },
  {
    code: "03 / OFFLINE & CSIT",
    title: "Offline-First Software & CSIT Instruction",
    summary:
      "Android, Windows desktop, and PWA utilities engineered to work without cloud dependencies, alongside structured CS instruction and manuals.",
    deliverables: [
      "On-device OMR/OCR exam scanning and SQLite analytics",
      "Offline C# / OOP interactive study labs via IndexedDB",
      "Plain-language user guides, rubrics, and lab suites",
    ],
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    number: "01",
    title: "Plan & Confirm First",
    detail:
      "I analyze the problem, lay out concrete trade-offs and affected components, and confirm scope before modifying production files.",
  },
  {
    number: "02",
    title: "Plain, Accessible UI/UX",
    detail:
      "Every interface accounts for loading, empty, error, and recovery states using native controls, readable contrast, and full keyboard support.",
  },
  {
    number: "03",
    title: "Honest Verification",
    detail:
      "I distinguish clearly between design concepts, tested prototypes, and finished builds—never claiming checks passed without running them after final edits.",
  },
  {
    number: "04",
    title: "Async, Output-Driven Delivery",
    detail:
      "I work best with written specifications, clear acceptance criteria, reproducible test runs, and clean documentation over unnecessary status calls.",
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: "2024 – PRESENT",
    title: "Computer Science Instructor (Faculty Member)",
    organization: "UM Tagum College · Department of Computing Education",
    summary:
      "Teaching introductory and core Java programming (CCE 102, CCE 105, CCE 109), Git/GitHub workflows, CS fundamentals, and robotics practical assessments while engineering internal faculty and internship software.",
  },
  {
    period: "IN PROGRESS",
    title: "Master in Information Technology (MIT)",
    organization: "Graduate Studies",
    summary:
      "Pursuing graduate study in Information Technology alongside active teaching and independent systems building.",
  },
  {
    period: "JUL 2024",
    title: "Bachelor of Science in Computer Science",
    organization: "UM Tagum College · Tagum City, Philippines",
    summary:
      "Completed BSCS degree with undergraduate thesis MaizeScan—a YOLOv8 mobile nutrient deficiency detector for maize leaves.",
  },
  {
    period: "2023",
    title: "Software Development Intern",
    organization: "Davao del Norte e-Governance Office",
    summary:
      "Contributed an Angular user-management module supporting internal digital governance tooling.",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    badge: "CERTIFICATION · 2026",
    title: "Information Technology Specialist – Databases",
    issuer: "Certiport / Pearson VUE",
    issued: "Awarded January 23, 2026 (5-year validity)",
    detail:
      "Validated relational schema modeling, SQL querying, data integrity constraints, and database maintenance fundamentals.",
  },
  {
    badge: "ELIGIBILITY · 2025",
    title: "Civil Service Eligibility — Professional Level",
    issuer: "Career Service Examination (CSE-PPT), Region XI",
    issued: "August 2025 Exam · Official Results October 2025",
    detail:
      "Passed the Philippine Career Service Professional Examination in Region XI (Davao Region).",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    tier: "Daily & Active Build Stack",
    items: [
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Tailwind CSS",
      "Python / FastAPI",
      "Flutter / Dart",
      "SQLite / IndexedDB",
      "Git & GitHub CLI",
      "Vitest / pytest",
    ],
  },
  {
    tier: "Desktop, Mobile & Automation",
    items: [
      "Electron",
      "C# / .NET 8 (WPF)",
      "Expo / React Native",
      "SQLCipher",
      "Workbox (PWA)",
      "Google Apps Script",
      "openpyxl / python-docx / pypdf",
      "Playwright",
    ],
  },
  {
    tier: "Instruction & AI Workflow Tooling",
    items: [
      "Java (NetBeans)",
      "YOLOv8 / ML Kit OCR",
      "Antigravity / Codex / AI Studio",
      "Remotion",
      "Technical Documentation",
    ],
  },
];

export const STACK_CALIBRATION_NOTE =
  "Stack exposure varies by project and maintenance cycle. Each case study states the exact modules built and verified rather than implying equal depth across every framework.";
