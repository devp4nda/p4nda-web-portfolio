import { CheckCircle2, FlaskConical, GraduationCap } from "lucide-react";
import type { BuildStatusKind } from "@/data/projects";

interface StatusBadgeProps {
  kind: BuildStatusKind;
  label: string;
}

const STYLE_MAP: Record<
  BuildStatusKind,
  {
    bg: string;
    ink: string;
    border: string;
  }
> = {
  active: {
    bg: "var(--status-active-bg)",
    ink: "var(--status-active-ink)",
    border: "var(--status-active-border)",
  },
  verified: {
    bg: "var(--status-verified-bg)",
    ink: "var(--status-verified-ink)",
    border: "var(--status-verified-border)",
  },
  thesis: {
    bg: "var(--status-thesis-bg)",
    ink: "var(--status-thesis-ink)",
    border: "var(--status-thesis-border)",
  },
};

export function StatusBadge({ kind, label }: StatusBadgeProps) {
  const palette = STYLE_MAP[kind];

  return (
    <span
      className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs font-medium"
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        borderColor: palette.border,
      }}
    >
      {kind === "active" ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : kind === "verified" ? (
        <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
