"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopy() {
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        setStatus("failed");
        return;
      }
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border px-4 py-2 text-sm font-medium transition-colors"
        style={{
          backgroundColor:
            status === "copied" ? "var(--success-bg)" : "var(--bg-surface-alt)",
          borderColor:
            status === "copied" ? "var(--success-border)" : "var(--border-strong)",
          color: status === "copied" ? "var(--success-ink)" : "var(--ink-primary)",
        }}
      >
        {status === "copied" ? (
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{status === "copied" ? "Email copied" : "Copy email"}</span>
      </button>
      <p
        role="status"
        aria-live="polite"
        className="min-h-[1.25rem] font-mono text-xs"
        style={{
          color: status === "failed" ? "var(--danger-ink)" : "var(--ink-muted)",
        }}
      >
        {status === "copied"
          ? `Copied ${email} to clipboard.`
          : status === "failed"
            ? `Clipboard unavailable — copy ${email} directly.`
            : ""}
      </p>
    </div>
  );
}
