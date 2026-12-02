import type { FlagshipProject } from "@/data/projects";

interface CaseStudyArchitectureDiagramProps {
  project: FlagshipProject;
  compact?: boolean;
}

function splitLabelLines(label: string, maxChars = 19): [string, string | null] {
  if (label.length <= maxChars) return [label, null];
  const words = label.split(" ");
  let firstLine = "";
  let index = 0;

  while (index < words.length) {
    const candidate = firstLine ? `${firstLine} ${words[index]}` : words[index];
    if (candidate.length <= maxChars || !firstLine) {
      firstLine = candidate;
      index += 1;
    } else {
      break;
    }
  }

  const rest = words.slice(index).join(" ").trim();
  return [firstLine, rest || null];
}

export function CaseStudyArchitectureDiagram({
  project,
  compact = false,
}: CaseStudyArchitectureDiagramProps) {
  const nodes = project.architectureFlow.slice(0, 4);

  return (
    <figure
      className="blueprint-grid-dense border p-4 sm:p-5"
      style={{
        backgroundColor: "var(--diagram-frame)",
        borderColor: "var(--border-strong)",
      }}
    >
      <div
        className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2 font-mono text-[11px]"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span style={{ color: "var(--accent-ink)" }}>
          {project.plate} · SYSTEM ARCHITECTURE SCHEMATIC
        </span>
        <span style={{ color: "var(--ink-muted)" }}>{project.repoVisibility}</span>
      </div>

      <svg
        role="img"
        aria-labelledby={`diagram-title-${project.slug}`}
        viewBox="0 0 880 196"
        className="h-auto w-full"
        fill="none"
      >
        <title id={`diagram-title-${project.slug}`}>
          {`${project.title} four-stage architectural flow diagram`}
        </title>

        {/* Outer blueprint border */}
        <rect
          x="6"
          y="6"
          width="868"
          height="184"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="5 4"
        />

        {nodes.map((node, index) => {
          const x = 22 + index * 214;
          const y = 30;
          const width = 190;
          const height = 132;
          const shortStage = node.stage.replace(/^\d+\s*·\s*/, "");
          const [line1, line2] = splitLabelLines(shortStage, 19);
          const code = `0${index + 1}`;
          const techLabel =
            project.stack[index] ?? project.domainTags[0] ?? "Local-First";

          return (
            <g key={node.stage}>
              {index < nodes.length - 1 ? (
                <g>
                  <line
                    x1={x + width}
                    y1={y + height / 2}
                    x2={x + width + 24}
                    y2={y + height / 2}
                    stroke="var(--accent-ink)"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${x + width + 24},${y + height / 2} ${x + width + 16},${y + height / 2 - 4} ${x + width + 16},${y + height / 2 + 4}`}
                    fill="var(--accent-ink)"
                  />
                </g>
              ) : null}

              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                fill="var(--diagram-node)"
                stroke={index === 0 ? "var(--accent-ink)" : "var(--border-strong)"}
                strokeWidth={index === 0 ? "1.75" : "1.25"}
              />

              <rect
                x={x}
                y={y}
                width={width}
                height="26"
                fill="var(--accent-soft)"
              />

              <text
                x={x + 12}
                y={y + 17}
                fill="var(--accent-ink)"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fontWeight="600"
              >
                STAGE {code}
              </text>

              <text
                x={x + 12}
                y={y + 49}
                fill="var(--ink-primary)"
                fontSize="13.5"
                fontFamily="var(--font-sans)"
                fontWeight="600"
              >
                {line1}
              </text>

              {line2 ? (
                <text
                  x={x + 12}
                  y={y + 66}
                  fill="var(--ink-primary)"
                  fontSize="13.5"
                  fontFamily="var(--font-sans)"
                  fontWeight="600"
                >
                  {line2}
                </text>
              ) : null}

              <text
                x={x + 12}
                y={y + 92}
                fill="var(--ink-secondary)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {techLabel.length > 24 ? `${techLabel.slice(0, 23)}…` : techLabel}
              </text>

              <line
                x1={x + 12}
                y1={y + 106}
                x2={x + width - 12}
                y2={y + 106}
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />

              <text
                x={x + 12}
                y={y + 121}
                fill="var(--ink-muted)"
                fontSize="10"
                fontFamily="var(--font-mono)"
              >
                {index === nodes.length - 1 ? "OUTPUT / VERIFIED" : "DETERMINISTIC PASS"}
              </text>
            </g>
          );
        })}
      </svg>

      {!compact ? (
        <figcaption
          className="mt-3 border-t pt-2.5 font-mono text-xs"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--ink-muted)",
          }}
        >
          Figure {project.plate.replace("PLATE ", "")}: End-to-end architecture pipeline for{" "}
          <cite className="not-italic font-semibold" style={{ color: "var(--ink-primary)" }}>
            {project.title}
          </cite>
          . No live student data or private source links exposed.
        </figcaption>
      ) : null}
    </figure>
  );
}
