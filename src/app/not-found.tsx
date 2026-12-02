import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-[70dvh] w-full max-w-4xl flex-col justify-center px-6 py-20"
    >
      <div
        className="border p-8 md:p-12"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <p
          className="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest uppercase"
          style={{ color: "var(--accent-ink)" }}
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          PLATE 404 · ROUTE NOT FOUND
        </p>
        <h1 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
          This blueprint plate does not exist.
        </h1>
        <p
          className="mb-8 max-w-xl text-base"
          style={{ color: "var(--ink-secondary)" }}
        >
          The case study or page you requested may have moved or is not part of the public portfolio index.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors"
            style={{
              backgroundColor: "var(--accent-solid)",
              color: "var(--accent-on-solid)",
            }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to portfolio home
          </Link>
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center border px-5 py-2.5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--ink-primary)",
            }}
          >
            View flagship case studies
          </Link>
        </div>
      </div>
    </main>
  );
}
