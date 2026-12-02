export type BuildStatusKind = "active" | "verified" | "thesis";

export interface FlagshipProject {
  slug: string;
  plate: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  statusKind: BuildStatusKind;
  repoVisibility: string;
  domainTags: string[];
  summary: string;
  verificationHighlight: string;
  problem: string;
  architectureSummary: string;
  architectureFlow: {
    stage: string;
    detail: string;
  }[];
  keyDecisions: string[];
  verifiedEvidence: string[];
  honestBoundaries: string[];
  stack: string[];
  demoWalkthroughNote?: string;
}

export interface SupportingBuild {
  id: string;
  title: string;
  statusLabel: string;
  statusKind: BuildStatusKind;
  repoNote: string;
  summary: string;
  verification: string;
  stack: string[];
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "photograde",
    plate: "PLATE 01",
    title: "PhotoGrade",
    subtitle: "100% Offline-First Flutter Android Exam Grader (OMR + ML Kit OCR)",
    statusLabel: "Active Android Build",
    statusKind: "active",
    repoVisibility: "Public Repository (devp4nda/photograde)",
    domainTags: ["Computer Vision", "Offline Mobile", "EdTech"],
    summary:
      "Camera-assisted Android exam grader supporting A–D and A–E sheets (1–100 items) across four scanning modes, a five-format answer key importer, configurable erasure policies, and on-device SQLite analytics exports.",
    verificationHighlight:
      "87/87 automated tests passing · flutter analyze 0 issues · 97.19 MB Release APK built",
    problem:
      "Faculty members grading printed bubble sheets, custom school bordered grids, or handwritten short-sheet answers often face paid proprietary hardware, rigid paper lock-in, or cloud scanning tools that upload sensitive student data.",
    architectureSummary:
      "Built as an entirely offline-first Flutter Android application (sqflite schema v3, Riverpod, GoRouter) pairing deterministic luminance/homography bubble classification with offline Google ML Kit OCR.",
    architectureFlow: [
      {
        stage: "01 · Key & Roster Input",
        detail:
          "Imports student rosters (CSV/XLSX) and parses answer keys across 5 formats (.docx, text .pdf, .csv, .xlsx, .md) with custom per-item point weights.",
      },
      {
        stage: "02 · Multi-Mode Capture",
        detail:
          "Supports School Bordered Sheets (90°/180°/270° auto-orientation + background-isolate LiveFrameAnalyzer lock-on), Printable A4 OMR PDFs, Custom Calibrated Grids, and Free-Sheet Handwritten OCR.",
      },
      {
        stage: "03 · Vision & Policy Scoring",
        detail:
          "Applies closed-form homography, adaptive thresholding, row curvature tracking, and configurable erasure/cross-out policies (strict, limited, or teacher-flagged).",
      },
      {
        stage: "04 · Local Gradebook & Export",
        detail:
          "Stores scores on-device in SQLite v3, surfaces distractor/item analytics charts, and exports reports offline to .xlsx, .csv, and .pdf.",
      },
    ],
    keyDecisions: [
      "Kept all student rosters, exam keys, captured sheet images, and gradebook tables strictly on-device in SQLite v3 with zero network dependency.",
      "Separated scanning pipelines into four explicit modes so teachers can grade existing school-bordered sheets alongside built-in fiducial OMR templates generated in background isolates.",
      "Created a Remotion-rendered 9:16 portrait walkthrough and Markdown/PDF user manuals to document real classroom workflows cleanly.",
    ],
    verifiedEvidence: [
      "flutter analyze --no-pub passed with 0 static analysis issues.",
      "87/87 automated unit, answer-key parser, SQLite repository, exporter, widget, and real-sheet tests passed locally.",
      "Android Release APK built at 97.19 MB alongside Markdown and PDF User Manuals.",
    ],
    honestBoundaries: [
      "Source repository is public at devp4nda/photograde; the rendered Quick-Start walkthrough video remains in the build archive.",
      "iOS App Store distribution is intentionally deprioritized; focus remains on offline Android execution.",
    ],
    stack: [
      "Flutter / Dart",
      "Riverpod & GoRouter",
      "sqflite (SQLite v3)",
      "Google ML Kit OCR",
      "Homography & Adaptive OMR",
      "syncfusion_flutter_pdf / excel",
      "Remotion (Video Guide)",
    ],
    demoWalkthroughNote:
      "A 9:16 Quick-Start Guide video walkthrough covering class setup, exam creation, 5-format answer key import, live capture, and analytics export exists in the private build archive and can be shared on request.",
  },
  {
    slug: "second-brain-studio",
    plate: "PLATE 02",
    title: "Second Brain & Brain Studio",
    subtitle: "Dual-Repo Markdown Vault & Encrypted GitHub-Synced Web Studio",
    statusLabel: "Active · Private Production App",
    statusKind: "active",
    repoVisibility: "Public UI (devp4nda/brain-studio) · Private Vault (devp4nda/second-brain)",
    domainTags: ["AI Memory", "Next.js App Router", "Local-First Sync"],
    summary:
      "Plain-text Markdown knowledge vault engineered for human + AI cross-assistant continuity, paired with an allowlisted Next.js App Router studio deployed on Vercel with SHA conflict protection and IndexedDB caching.",
    verificationHighlight:
      "21/21 Vitest tests passing · tsc/eslint/next build clean · 16 indexed notes (0 secrets/PII)",
    problem:
      "Moving across local AI coding tools and web chats causes repeated re-briefing, silent stale-tab overwrites on shared files, and accidental exposure of personal or student details inside notes.",
    architectureSummary:
      "Separated storage from presentation: a pure Git-backed Markdown vault handles deterministic indexing and safety gates, while a hardened Next.js web app handles remote visual editing and 3D knowledge-graph navigation.",
    architectureFlow: [
      {
        stage: "01 · Durable Vault Layer",
        detail:
          "Four-folder Markdown vault (core/, projects/, ideas/, inbox/) using [[wikilinks]], AI_PROTOCOL.md read-first rules, and deterministic build-index.mjs.",
      },
      {
        stage: "02 · Safety & CI Gate",
        detail:
          "Pre-push check-safety.mjs blocks real PII, tokens, or secrets; serialized GitHub Actions workflow rebuilds BRAIN_INDEX.md safely with git pull --rebase.",
      },
      {
        stage: "03 · Hardened Web Studio",
        detail:
          "Next.js App Router UI on Vercel using allowlisted GitHub OAuth, AES-256-GCM encrypted __Host- session cookies, and modern CSP/security headers.",
      },
      {
        stage: "04 · SHA-Guarded Sync",
        detail:
          "Caches note blobs in IndexedDB for instant reads and requires expectedSha on every GitHub API PUT to catch 409 conflicts alongside tab-focus auto-sync.",
      },
    ],
    keyDecisions: [
      "Kept notes as plain Markdown in an isolated repository so AI assistants and local editors never depend on proprietary database formats.",
      "Enforced staged AI writes with diff review and automated safety checks instead of letting background agents push unverified edits.",
      "Added draft-preserving 401 session recovery and 409 SHA conflict guards so browser edits cannot silently clobber local Git commits.",
    ],
    verifiedEvidence: [
      "Production Vercel deployment synced cleanly with the private Markdown vault across 16 indexed notes (0 secrets, 0 PII).",
      "brain-studio passes tsc --noEmit, eslint ., 21/21 Vitest tests, and production next build after auth and sync hardening.",
    ],
    honestBoundaries: [
      "The Markdown vault (devp4nda/second-brain) and studio OAuth allowlist remain strictly private while the Brain Studio UI source is public.",
      "Background refresh_token rotation depends on GitHub App vs. classic OAuth App credentials; classic OAuth cleanly falls back to explicit draft-preserving re-auth.",
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript & Tailwind CSS",
      "Markdown & Wikilinks",
      "GitHub REST API & Actions",
      "AES-256-GCM Cookies",
      "IndexedDB",
      "Vitest",
    ],
  },
  {
    slug: "ciel",
    plate: "PLATE 03",
    title: "Ciel (multi-agent-office)",
    subtitle: "Local-First 2.5D Isometric Multi-Agent Studio & Delegation Hub",
    statusLabel: "Active Desktop Build",
    statusKind: "active",
    repoVisibility: "Public Repository (devp4nda/ciel)",
    domainTags: ["Multi-Agent AI", "Electron Desktop", "Context Engineering"],
    summary:
      "Local-first Windows desktop workspace combining a 2.5D isometric multi-agent office view with account-switchable lead delegation, Smart Triage, and Portable Context Packs backed by local SQLite.",
    verificationHighlight:
      "Active local Windows Electron build · main branch synced with scoped AGENTS.md workflow",
    problem:
      "Orchestrating parallel coding agents and switching AI accounts across long-running builds makes it hard to track ownership, triage tasks, and preserve structured context offline.",
    architectureSummary:
      "Structured around an Electron + TypeScript + React desktop shell storing workspace delegation state in local SQLite so task routing and context packs stay fast without cloud dependency.",
    architectureFlow: [
      {
        stage: "01 · Local Workspace State",
        detail:
          "Persists project context, delegation records, and agent roles locally inside SQLite for responsive offline interaction.",
      },
      {
        stage: "02 · Smart Triage & Lead Hub",
        detail:
          "Coordinates lead-worker delegation across account-switchable @openai/codex sessions with clear task ownership.",
      },
      {
        stage: "03 · Portable Context Packs",
        detail:
          "Packages focused project specifications and working rules into reproducible bundles that bridge desktop agents and web chats.",
      },
      {
        stage: "04 · 2.5D Studio & Verification",
        detail:
          "Visualizes active agent states inside an isometric workspace paired with a strict AGENTS.md verification checklist.",
      },
    ],
    keyDecisions: [
      "Chose local SQLite persistence over a hosted orchestration backend so delegation history remains private and responsive on Windows.",
      "Designed Portable Context Packs to export compact project slices instead of flooding context windows with raw repository dumps.",
    ],
    verifiedEvidence: [
      "Canonical local checkout maintained in sync on devp4nda/ciel (main) under an explicit verification and commit checklist.",
      "Core Electron, React, TypeScript, and SQLite multi-agent delegation architecture actively developed and tracked.",
    ],
    honestBoundaries: [
      "Under active local iteration; source and Windows builds are available at devp4nda/ciel.",
      "Designed as an engineering studio workbench rather than a packaged public desktop installer.",
    ],
    stack: [
      "Electron",
      "TypeScript",
      "React",
      "SQLite",
      "@openai/codex",
      "Portable Context Packs",
    ],
  },
  {
    slug: "internship-operations-suite",
    plate: "PLATE 04",
    title: "Internship Operations Suite",
    subtitle: "Paired Schedule Validator, Batch Letter Generator & Offline Rotation Tracker",
    statusLabel: "Verified Prototypes",
    statusKind: "verified",
    repoVisibility:
      "Private Repositories (devp4nda/internship-endorsement-manager & internship-deployment-reminder)",
    domainTags: ["Operations Automation", "FastAPI + React", "Flutter + SQLite"],
    summary:
      "Two schema-aligned tools replacing manual internship spreadsheet tracking: a FastAPI + React endorsement manager that audits Excel conflicts and generates batch .docx/PDF packets, plus an offline Flutter rotation reminder app.",
    verificationHighlight:
      "28/28 pytest + Vite build clean (Manager) · 97/97 Flutter tests passing (Reminder v0.7.0+8)",
    problem:
      "Coordinating student internship placements across multiple host organizations via raw spreadsheets invites double-bookings, capacity breaches, mismatched Word endorsement letters, and missed rotation milestones.",
    architectureSummary:
      "Split coordination into a Windows-packaged desktop/web admin pipeline (Python/FastAPI + React/Vite + SQLite) and a downstream Android companion (Flutter + Dart + SQLite) sharing validated Excel plotting schemas.",
    architectureFlow: [
      {
        stage: "01 · Spreadsheet Ingestion",
        detail:
          "Imports multi-sheet Excel internship plotting files via openpyxl while preserving original source workbooks and roster ordering.",
      },
      {
        stage: "02 · Diagnostics & Auto-Repair",
        detail:
          "Detects scheduling overlaps, host capacity limits, and malformed cells with interactive repair previews before document generation.",
      },
      {
        stage: "03 · Batch .docx & PDF Export",
        detail:
          "Generates editable Word endorsement letters alongside Letter Index.csv, ZIP archives, and LibreOffice PDF previews for visual sign-off.",
      },
      {
        stage: "04 · Offline Rotation Tracker",
        detail:
          "Flutter Android app imports matching plotting schedules into SQLite to track active rotations, waiting gaps, and scheduled reminders.",
      },
    ],
    keyDecisions: [
      "Kept generated endorsement outputs as editable .docx batches paired with PDF review previews so coordinators can verify names, dates, and institutional formatting before issuance.",
      "Protected real institutional rosters strictly by running all automated suites exclusively against synthetic plotting fixtures.",
      "Separated Flutter unit-test verification from physical-device Android alarm/battery verification so notification reliability is never assumed prematurely.",
    ],
    verifiedEvidence: [
      "Endorsement Manager verified Dec 1, 2026: 28/28 pytest tests (Python 3.12.14) and tsc -b && vite build passed with 0 errors.",
      "Deployment Reminder (v0.7.0+8) verified Dec 1, 2026: 97/97 Flutter unit/widget tests passing in clean checkout.",
    ],
    honestBoundaries: [
      "Both private repositories use synthetic test data publicly; real institutional plotting files remain strictly excluded.",
      "Endorsement Manager's Nov 3 portable .exe lags a verified Dec 1 App.tsx fix until rebuilt; Deployment Reminder still requires a physical Android alarm/battery-optimization/timezone test pass (plus 17 historical JVM tests).",
    ],
    stack: [
      "Python & FastAPI",
      "React 18 / TypeScript / Vite",
      "openpyxl / python-docx / pypdf",
      "pywebview & LibreOffice PDF",
      "Flutter & Dart",
      "SQLite",
      "pytest & Flutter Test",
    ],
  },
  {
    slug: "maizescan",
    plate: "PLATE 05",
    title: "MaizeScan",
    subtitle: "Mobile-Based Nutrient Deficiency Detection in Maize Leaves Using Deep Learning",
    statusLabel: "Completed BSCS Thesis · 2024",
    statusKind: "thesis",
    repoVisibility: "Academic Thesis Project (No Public GitHub Repository)",
    domainTags: ["Deep Learning", "YOLOv8", "Academic Research"],
    summary:
      "July 2024 BSCS undergraduate thesis mobile application applying YOLOv8 object detection to identify Nitrogen (N), Phosphorus (P), and Potassium (K) macronutrient deficiencies in maize leaves with localized crop guidance.",
    verificationHighlight:
      "80.6% training mAP · 100% validation accuracy on thesis dataset (splits kept distinct)",
    problem:
      "Recognizing distinct macronutrient deficiencies early in smallholder maize farming is error-prone by naked eye alone, delaying corrective soil and crop management.",
    architectureSummary:
      "Trained and integrated a lightweight YOLOv8 object-detection model inside a mobile interface built to detect N, P, and K visual leaf symptoms and surface actionable local management steps.",
    architectureFlow: [
      {
        stage: "01 · Leaf Image Capture",
        detail:
          "Accepts maize leaf images on mobile for rapid on-device visual inspection across targeted nutrient deficiency classes.",
      },
      {
        stage: "02 · YOLOv8 Detection",
        detail:
          "Localizes symptomatic leaf regions and classifies Nitrogen (N), Phosphorus (P), or Potassium (K) deficiencies.",
      },
      {
        stage: "03 · Localized Guidance",
        detail:
          "Maps detected macronutrient class to concise, practical crop management recommendations.",
      },
      {
        stage: "04 · Thesis Evaluation",
        detail:
          "Defended before UM Tagum College CS faculty panel (July 2024) with Co-Author Alexandra P. Aniñon.",
      },
    ],
    keyDecisions: [
      "Scoped detection classes tightly to three high-impact macronutrients (N, P, K) so mobile inference and recommendations remained clear and actionable.",
      "Reported training mAP (80.6%) and validation accuracy (100%) strictly as separate dataset measures without claiming unverified open-field benchmarks.",
    ],
    verifiedEvidence: [
      "Completed BSCS thesis defense (UM Tagum College, July 2024) with recorded thesis benchmarks (80.6% training mAP, 100% validation accuracy).",
    ],
    honestBoundaries: [
      "Archived July 2024 academic research milestone with no public source repository under devp4nda.",
      "Field generalization across lighting, soil, and regional varieties outside the curated thesis dataset was not evaluated.",
    ],
    stack: ["YOLOv8", "Deep Learning", "Computer Vision", "Mobile UI"],
  },
];

export const SUPPORTING_BUILDS: SupportingBuild[] = [
  {
    id: "cs-lab",
    title: "C/S Lab",
    statusLabel: "Verified Prototype · v1.0.0",
    statusKind: "verified",
    repoNote: "Public Repo (devp4nda/cs-lab)",
    summary:
      "Offline-capable PWA for Software Development Fundamentals covering C# and OOP across 11 live lessons (45 syllabus routes total), interactive quizzes, bookmarks, and IndexedDB backup/restore.",
    verification: "44/44 tests (39 Vitest + 5 Node) & Vite build passed · Classroom QA pending",
    stack: ["React 19", "TypeScript", "Vite 7", "Workbox PWA", "IndexedDB"],
  },
  {
    id: "consultation-booking-system",
    title: "Consultation Booking System",
    statusLabel: "Verified Prototype",
    statusKind: "verified",
    repoNote: "Google Apps Script Project",
    summary:
      "Gated faculty consultation workflow (Forms -> Apps Script -> Sheets -> Calendar) verifying university identity before showing an inline calendar picker for 60-minute PHT slots with LockService concurrency guards and SHA-256 eventId idempotency.",
    verification: "21/21 Node sandbox tests & live v2 script inspected · Prod domain gates pending",
    stack: ["Google Forms", "Apps Script (V8)", "Sheets", "Calendar Freebusy"],
  },
  {
    id: "photorescue",
    title: "PhotoRescue",
    statusLabel: "Active Desktop Utility",
    statusKind: "active",
    repoNote: "Local Desktop Build",
    summary:
      "Evolved from a read-only Python/PySide6/Pillow repair prototype into a native Windows .NET 8 + WPF camera .JPG and SD card recovery app wrapping PhotoRec with pixel verification and 3-tier categorized exports.",
    verification: "Categorized verification output (01_Full_Photos / 02_Partial / 03_Preview_Only)",
    stack: ["C# / .NET 8", "WPF", "PhotoRec", "Python / PySide6"],
  },
  {
    id: "clarity",
    title: "Clarity Budget Tracker",
    statusLabel: "Prototype",
    statusKind: "verified",
    repoNote: "Public Repo (devp4nda/Clarity-App)",
    summary:
      "Personal offline-first Android budget and expense tracker encrypting financial entries locally on-device with SQLCipher instead of relying on cloud accounts.",
    verification: "Signed v1.0.0 APK checks & UI tests passed · Public store release incomplete",
    stack: ["Expo", "React Native", "SQLCipher", "Android"],
  },
  {
    id: "csit-curriculum-guides",
    title: "CSIT Curriculum & Technical Guides",
    statusLabel: "Active Teaching Artifacts",
    statusKind: "active",
    repoNote: "Public Repo (devp4nda/git-tutorial-app) & Course Suites",
    summary:
      "Beginner-first Windows CLI & GitHub Desktop manuals ('Git and GitHub From Zero'), MO-300 PowerPoint teacher training decks, 100-point formula-driven robotics rubrics, and reproducible CS lab guides.",
    verification: "Used across live UMTC undergraduate instruction & high school teacher workshops",
    stack: ["Markdown", "Python (python-pptx)", "Interactive HTML", "Java / Excel"],
  },
];

export function getFlagshipBySlug(slug: string): FlagshipProject | undefined {
  return FLAGSHIP_PROJECTS.find((project) => project.slug === slug);
}
