import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#08111F",
          color: "#F0F6FC",
          backgroundImage:
            "linear-gradient(to right, rgba(96, 165, 250, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(148, 184, 232, 0.25)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: "#2563EB",
                border: "2px solid #93C5FD",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                letterSpacing: "0.08em",
                color: "#93C5FD",
                fontWeight: 600,
              }}
            >
              devp4nda · PORTFOLIO MONOGRAPH
            </span>
          </div>
          <span style={{ fontSize: "20px", color: "#AEC4DF" }}>
            TAGUM CITY, PH · REMOTE (UTC+8)
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
            Eduardo C. Catahuran Jr.
          </div>
          <div style={{ fontSize: "32px", color: "#60A5FA", fontWeight: 500 }}>
            Software Engineer, AI-Workflow Engineer & CSIT Educator
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#AEC4DF",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Offline-first mobile and desktop systems, human-in-the-loop AI workflows, and documented academic operations tooling.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            borderTop: "1px solid rgba(148, 184, 232, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#93C5FD",
          }}
        >
          <span>PLATE 01 · PhotoGrade</span>
          <span>·</span>
          <span>PLATE 02 · Second Brain & Studio</span>
          <span>·</span>
          <span>PLATE 03 · Ciel</span>
          <span>·</span>
          <span>PLATE 04 · Internship Suite</span>
          <span>·</span>
          <span>PLATE 05 · MaizeScan</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
