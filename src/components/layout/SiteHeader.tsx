"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_IDENTITY } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/#work", label: "Work", matchPrefix: "/work" },
  { href: "/#more-builds", label: "More Builds", matchPrefix: "" },
  { href: "/#process", label: "Process", matchPrefix: "" },
  { href: "/#about", label: "About", matchPrefix: "" },
  { href: "/#contact", label: "Contact", matchPrefix: "" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPathname(null);
        toggleBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--bg-canvas) 88%, transparent)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex min-h-[44px] items-center gap-3 pr-2 no-underline"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center border font-mono text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-ink)",
              color: "var(--accent-ink)",
            }}
          >
            P4
          </span>
          <span className="flex flex-col leading-none">
            <span
              className="font-mono text-sm font-semibold tracking-wider"
              style={{ color: "var(--ink-primary)" }}
            >
              {PORTFOLIO_IDENTITY.brand}
            </span>
            <span
              className="mt-1 hidden font-mono text-[10px] tracking-[0.14em] uppercase sm:inline"
              style={{ color: "var(--ink-muted)" }}
            >
              Eduardo C. Catahuran Jr.
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isWorkRoute =
                  Boolean(item.matchPrefix) &&
                  pathname.startsWith(item.matchPrefix);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center border-b-2 px-3 py-2 text-sm font-medium transition-colors"
                      style={{
                        color: isWorkRoute
                          ? "var(--accent-ink)"
                          : "var(--ink-secondary)",
                        borderColor: isWorkRoute
                          ? "var(--accent-ink)"
                          : "transparent",
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle />

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border md:hidden"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--ink-primary)",
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isWorkRoute =
                Boolean(item.matchPrefix) && pathname.startsWith(item.matchPrefix);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenPathname(null)}
                    className="flex min-h-[48px] items-center justify-between border px-4 py-3 text-base font-medium transition-colors"
                    style={{
                      backgroundColor: isWorkRoute
                        ? "var(--accent-soft)"
                        : "transparent",
                      borderColor: isWorkRoute
                        ? "var(--accent-ink)"
                        : "var(--border-subtle)",
                      color: isWorkRoute
                        ? "var(--accent-ink)"
                        : "var(--ink-primary)",
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--ink-muted)" }}
                      aria-hidden="true"
                    >
                      -&gt;
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
