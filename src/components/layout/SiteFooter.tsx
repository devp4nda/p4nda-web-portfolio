import Link from "next/link";
import { ArrowUp, GitBranch, Mail } from "lucide-react";
import { PORTFOLIO_IDENTITY } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p
              className="mb-2 font-mono text-xs font-semibold tracking-[0.16em] uppercase"
              style={{ color: "var(--accent-ink)" }}
            >
              {PORTFOLIO_IDENTITY.brand} · ARCHITECTURE MONOGRAPH
            </p>
            <p
              className="mb-2 text-lg font-semibold"
              style={{ color: "var(--ink-primary)" }}
            >
              {PORTFOLIO_IDENTITY.fullName}
            </p>
            <p className="mb-4 text-sm" style={{ color: "var(--ink-secondary)" }}>
              {PORTFOLIO_IDENTITY.headline} — {PORTFOLIO_IDENTITY.location} (
              {PORTFOLIO_IDENTITY.timezone}).
            </p>
            <p className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
              {PORTFOLIO_IDENTITY.repoVisibilityNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p
              className="mb-3 font-mono text-xs tracking-[0.14em] uppercase"
              style={{ color: "var(--ink-muted)" }}
            >
              Sections
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  href="/#work"
                  className="inline-flex min-h-[44px] items-center hover:underline"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  Flagship Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/#more-builds"
                  className="inline-flex min-h-[44px] items-center hover:underline"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  More Builds & Teaching
                </Link>
              </li>
              <li>
                <Link
                  href="/#process"
                  className="inline-flex min-h-[44px] items-center hover:underline"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  How I Work
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="inline-flex min-h-[44px] items-center hover:underline"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  Background & Stack
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p
              className="mb-3 font-mono text-xs tracking-[0.14em] uppercase"
              style={{ color: "var(--ink-muted)" }}
            >
              Direct Channels
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 hover:underline"
                  style={{ color: "var(--ink-primary)" }}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-2 hover:underline"
                  style={{ color: "var(--ink-primary)" }}
                >
                  <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>github.com/{PORTFOLIO_IDENTITY.githubHandle}</span>
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <a
                href="#top"
                className="inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono text-xs transition-colors"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--ink-primary)",
                }}
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to top</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-2 border-t pt-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--ink-muted)",
          }}
        >
          <p>
            © 2026 {PORTFOLIO_IDENTITY.fullName} ({PORTFOLIO_IDENTITY.brand}). Built with Next.js, TypeScript & Tailwind CSS.
          </p>
          <p>All public screenshots & diagrams exclude real student PII.</p>
        </div>
      </div>
    </footer>
  );
}
