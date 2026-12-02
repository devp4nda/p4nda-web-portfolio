import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroBlueprintDiagram } from "@/components/diagrams/HeroBlueprintDiagram";
import { PORTFOLIO_IDENTITY } from "@/data/profile";

const HERO_METRICS = [
  { label: "Flagship Plates", value: "05 Case Studies" },
  { label: "Lead Build", value: "PhotoGrade (87/87 tests)" },
  { label: "Current Faculty", value: "UMTC CS Instructor" },
  { label: "GitHub Scope", value: "devp4nda · Private Repos" },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="blueprint-grid border-b py-12 sm:py-16 lg:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span
              className="border px-2.5 py-1 font-semibold tracking-wider uppercase"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-ink)",
                color: "var(--accent-ink)",
              }}
            >
              {PORTFOLIO_IDENTITY.brand}
            </span>
            <span
              className="inline-flex items-center gap-1.5"
              style={{ color: "var(--ink-muted)" }}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {PORTFOLIO_IDENTITY.location} · {PORTFOLIO_IDENTITY.timezone}
              </span>
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--ink-primary)", lineHeight: 1.12 }}
          >
            {PORTFOLIO_IDENTITY.fullName}
          </h1>

          <p
            className="mb-5 text-lg font-medium sm:text-xl"
            style={{ color: "var(--accent-ink)" }}
          >
            {PORTFOLIO_IDENTITY.headline}
          </p>

          <p
            className="mb-8 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--ink-secondary)" }}
          >
            {PORTFOLIO_IDENTITY.heroSummary}
          </p>

          <div className="mb-8 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="inline-flex min-h-[48px] items-center gap-2 px-5 py-3 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "var(--accent-solid)",
                color: "var(--accent-on-solid)",
              }}
            >
              <span>Read Flagship Case Studies</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-[48px] items-center border px-5 py-3 text-sm font-medium transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
                color: "var(--ink-primary)",
              }}
            >
              Contact ({PORTFOLIO_IDENTITY.email})
            </Link>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_METRICS.map((item) => (
              <div
                key={item.label}
                className="border p-3"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <dt
                  className="mb-1 font-mono text-[10px] tracking-[0.12em] uppercase"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {item.label}
                </dt>
                <dd
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <HeroBlueprintDiagram />
        </div>
      </div>
    </section>
  );
}
