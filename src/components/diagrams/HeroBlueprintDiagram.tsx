"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BlueprintLayer {
  id: string;
  code: string;
  label: string;
  plate: string;
  slug: string;
  title: string;
  spec: string;
  verification: string;
}

const LAYERS: BlueprintLayer[] = [
  {
    id: "mobile-vision",
    code: "01",
    label: "Mobile Vision",
    plate: "PLATE 01",
    slug: "photograde",
    title: "PhotoGrade — Offline OMR + ML Kit Grader",
    spec: "Flutter + sqflite v3 + 4 scanning modes + 5-format answer key parser",
    verification: "87/87 tests passing · flutter analyze 0 issues · 97.19 MB APK",
  },
  {
    id: "ai-workflows",
    code: "02",
    label: "AI Workflows",
    plate: "PLATE 02 & 03",
    slug: "second-brain-studio",
    title: "Second Brain Studio & Ciel Agent Workspace",
    spec: "Markdown + GitHub OAuth + AES-256-GCM + SHA 409 guards + Electron/SQLite",
    verification: "21/21 Vitest passing · 16 indexed notes (0 secrets / 0 PII)",
  },
  {
    id: "ops-automation",
    code: "03",
    label: "Ops Automation",
    plate: "PLATE 04",
    slug: "internship-operations-suite",
    title: "Internship Operations Suite",
    spec: "FastAPI + openpyxl conflict checks + batch .docx/PDF + Flutter rotation alerts",
    verification: "28/28 pytest + Vite build clean · 97/97 Flutter unit tests",
  },
  {
    id: "csit-teaching",
    code: "04",
    label: "CSIT & Research",
    plate: "PLATE 05 + SHELF",
    slug: "maizescan",
    title: "MaizeScan Thesis & Offline CSIT Tooling",
    spec: "YOLOv8 leaf detection · C/S Lab Workbox PWA · Git & MO-300 teacher suites",
    verification: "80.6% training mAP / 100% val accuracy · 44/44 C/S Lab tests",
  },
];

export function HeroBlueprintDiagram() {
  const [activeId, setActiveId] = useState<string>(LAYERS[0].id);
  const active = LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[0];

  return (
    <div
      className="blueprint-grid-dense border p-5 sm:p-6"
      style={{
        backgroundColor: "var(--diagram-frame)",
        borderColor: "var(--border-strong)",
      }}
    >
      <div
        className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span style={{ color: "var(--accent-ink)" }}>
          FIG. 00 — ARCHITECTURAL INDEX
        </span>
        <span style={{ color: "var(--ink-muted)" }}>SELECT LAYER TO INSPECT</span>
      </div>

      {/* Layer Selector Buttons */}
      <div className="mb-5 grid grid-cols-2 gap-2">
        {LAYERS.map((layer) => {
          const isSelected = layer.id === active.id;
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveId(layer.id)}
              className="flex min-h-[44px] cursor-pointer items-center gap-2 border px-3 py-2 text-left font-mono text-xs transition-colors"
              style={{
                backgroundColor: isSelected
                  ? "var(--accent-soft)"
                  : "var(--diagram-node)",
                borderColor: isSelected
                  ? "var(--accent-ink)"
                  : "var(--border-subtle)",
                color: isSelected ? "var(--ink-primary)" : "var(--ink-secondary)",
              }}
            >
              <span style={{ color: "var(--accent-ink)" }}>{layer.code}</span>
              <span className="truncate font-medium">{layer.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Blueprint Schematic SVG */}
      <div
        className="mb-4 border p-3"
        style={{
          backgroundColor: "var(--bg-canvas)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 460 190"
          className="h-auto w-full"
          fill="none"
        >
          {/* Coordinate registration frame */}
          <rect
            x="10"
            y="10"
            width="440"
            height="170"
            stroke="var(--border-subtle)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M4 10H16M10 4V16 M444 10H456M450 4V16 M4 180H16M10 174V186 M444 180H456M450 174V186"
            stroke="var(--accent-ink)"
            strokeOpacity="0.6"
            strokeWidth="1"
          />

          {/* Connector rails */}
          <line
            x1="150"
            y1="56"
            x2="310"
            y2="56"
            stroke="var(--diagram-line)"
            strokeWidth="1.5"
          />
          <line
            x1="150"
            y1="134"
            x2="310"
            y2="134"
            stroke="var(--diagram-line)"
            strokeWidth="1.5"
          />
          <line
            x1="230"
            y1="56"
            x2="230"
            y2="134"
            stroke="var(--diagram-line)"
            strokeWidth="1.5"
          />

          {/* Central core node */}
          <circle
            cx="230"
            cy="95"
            r="22"
            fill="var(--bg-surface)"
            stroke="var(--accent-ink)"
            strokeWidth="1.5"
          />
          <text
            x="230"
            y="99"
            textAnchor="middle"
            fill="var(--ink-primary)"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            CORE
          </text>

          {/* 4 Layer Nodes */}
          {[
            { id: "mobile-vision", x: 24, y: 26, code: "01", name: "VISION / OMR" },
            { id: "ai-workflows", x: 310, y: 26, code: "02", name: "AI WORKFLOWS" },
            { id: "ops-automation", x: 24, y: 112, code: "03", name: "OPS & DOCS" },
            { id: "csit-teaching", x: 310, y: 112, code: "04", name: "CSIT / THESIS" },
          ].map((node) => {
            const isActive = node.id === active.id;
            return (
              <g key={node.id}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="126"
                  height="52"
                  fill={isActive ? "var(--accent-soft)" : "var(--diagram-node)"}
                  stroke={isActive ? "var(--accent-ink)" : "var(--border-strong)"}
                  strokeWidth={isActive ? "2" : "1"}
                />
                <text
                  x={node.x + 12}
                  y={node.y + 21}
                  fill="var(--accent-ink)"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                >
                  {node.code}
                </text>
                <text
                  x={node.x + 12}
                  y={node.y + 39}
                  fill="var(--ink-primary)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fontWeight={isActive ? "600" : "500"}
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Spec Readout */}
      <div
        className="border p-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[11px]">
          <span style={{ color: "var(--accent-ink)" }}>{active.plate}</span>
          <span style={{ color: "var(--status-verified-ink)" }}>
            VERIFIED BASELINE
          </span>
        </div>
        <p
          className="mb-1 text-sm font-semibold"
          style={{ color: "var(--ink-primary)" }}
        >
          {active.title}
        </p>
        <p className="mb-2 text-xs" style={{ color: "var(--ink-secondary)" }}>
          {active.spec}
        </p>
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 font-mono text-[11px]"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <span style={{ color: "var(--ink-muted)" }}>{active.verification}</span>
          <Link
            href={`/work/${active.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1 font-semibold hover:underline"
            style={{ color: "var(--accent-ink)" }}
          >
            <span>Inspect plate</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
