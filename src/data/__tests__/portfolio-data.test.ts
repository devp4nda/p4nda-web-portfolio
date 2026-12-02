import { describe, expect, it } from "vitest";
import {
  CREDENTIALS,
  PORTFOLIO_IDENTITY,
  TIMELINE_ENTRIES,
} from "../profile";
import {
  FLAGSHIP_PROJECTS,
  SUPPORTING_BUILDS,
  getFlagshipBySlug,
} from "../projects";

describe("portfolio data integrity and privacy guardrails", () => {
  it("keeps PhotoGrade first as PLATE 01 with 5 flagship case studies", () => {
    expect(FLAGSHIP_PROJECTS).toHaveLength(5);
    expect(FLAGSHIP_PROJECTS.map((p) => p.slug)).toEqual([
      "photograde",
      "second-brain-studio",
      "ciel",
      "internship-operations-suite",
      "maizescan",
    ]);
    expect(FLAGSHIP_PROJECTS[0]?.plate).toBe("PLATE 01");
    expect(FLAGSHIP_PROJECTS[0]?.title).toBe("PhotoGrade");
  });

  it("provides unique valid slugs and full architecture/verification data", () => {
    const slugs = new Set(FLAGSHIP_PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(FLAGSHIP_PROJECTS.length);

    for (const project of FLAGSHIP_PROJECTS) {
      expect(getFlagshipBySlug(project.slug)).toEqual(project);
      expect(project.architectureFlow.length).toBeGreaterThanOrEqual(3);
      expect(project.keyDecisions.length).toBeGreaterThanOrEqual(2);
      expect(project.verifiedEvidence.length).toBeGreaterThanOrEqual(1);
      expect(project.honestBoundaries.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("enforces brand, public email, MIT in progress, and Civil Service eligibility", () => {
    expect(PORTFOLIO_IDENTITY.brand).toBe("devp4nda");
    expect(PORTFOLIO_IDENTITY.email).toBe("ecatahuran12@gmail.com");
    expect(PORTFOLIO_IDENTITY.headline).toBe(
      "Software Engineer, AI-Workflow Engineer & CSIT Educator",
    );

    const mit = TIMELINE_ENTRIES.find((entry) =>
      entry.title.includes("Master in Information Technology"),
    );
    expect(mit?.period).toBe("IN PROGRESS");

    const civilService = CREDENTIALS.find((item) =>
      item.title.includes("Civil Service"),
    );
    expect(civilService).toBeDefined();
  });

  it("never leaks excluded projects, internal emails, or private demo media paths", () => {
    const serialized = JSON.stringify({
      identity: PORTFOLIO_IDENTITY,
      timeline: TIMELINE_ENTRIES,
      credentials: CREDENTIALS,
      flagships: FLAGSHIP_PROJECTS,
      supporting: SUPPORTING_BUILDS,
    }).toLowerCase();

    const emails = serialized.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g) ?? [];
    expect(emails.length).toBeGreaterThan(0);
    expect(new Set(emails)).toEqual(new Set(["ecatahuran12@gmail.com"]));

    const forbidden = [
      "code-box-studios",
      "campus borrowing",
      "python_project",
      "photograde_quickstart_guide.mp4",
      "umbraco",
      "dela cruz, juan",
      ".edu.ph",
    ];

    for (const term of forbidden) {
      expect(serialized).not.toContain(term);
    }
  });
});
