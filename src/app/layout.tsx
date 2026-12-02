import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PORTFOLIO_IDENTITY } from "@/data/profile";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://p4nda-web-portfolio.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08111F" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7FC" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PORTFOLIO_IDENTITY.brand} — ${PORTFOLIO_IDENTITY.fullName}`,
    template: `%s | ${PORTFOLIO_IDENTITY.brand}`,
  },
  description:
    "Portfolio of Eduardo C. Catahuran Jr. (devp4nda) — Software Engineer, AI-Workflow Engineer & CSIT Educator building offline-first applications, workflow automation, and local-first AI tools.",
  keywords: [
    "devp4nda",
    "Eduardo C. Catahuran Jr.",
    "Software Engineer",
    "AI-Workflow Engineer",
    "CSIT Educator",
    "PhotoGrade",
    "Second Brain",
    "Next.js",
    "Flutter",
  ],
  authors: [{ name: PORTFOLIO_IDENTITY.fullName }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: PORTFOLIO_IDENTITY.brand,
    title: `${PORTFOLIO_IDENTITY.brand} — ${PORTFOLIO_IDENTITY.fullName}`,
    description:
      "Software Engineer, AI-Workflow Engineer & CSIT Educator. Architectural case studies covering PhotoGrade, Second Brain & Brain Studio, Ciel, Internship Operations Suite, and MaizeScan.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_IDENTITY.brand} — ${PORTFOLIO_IDENTITY.fullName}`,
    description:
      "Software Engineer, AI-Workflow Engineer & CSIT Educator. Offline-first software, AI workflows, and documented operations tooling.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("devp4nda-theme");var t=s==="light"?"light":"dark";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="color-scheme"]');if(m){m.setAttribute("content",t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
