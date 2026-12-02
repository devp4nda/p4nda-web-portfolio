"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "dark" | "light";

const STORAGE_KEY = "devp4nda-theme";
const THEME_EVENT = "devp4nda-theme-change";

function applyTheme(theme: ThemeMode) {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", theme);
  }
}

function getClientTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerTheme(): ThemeMode {
  return "dark";
}

function subscribeTheme(onStoreChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return;
    const next: ThemeMode = event.newValue === "light" ? "light" : "dark";
    applyTheme(next);
    onStoreChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, onStoreChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme,
  );

  function toggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors when site data is restricted.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border px-3 py-2 font-mono text-xs font-medium tracking-wide transition-colors"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-strong)",
        color: "var(--ink-primary)",
      }}
    >
      {isLight ? (
        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span className="visually-hidden">Switch theme to </span>
      <span>{isLight ? "Dark Blueprint" : "Light Paper"}</span>
    </button>
  );
}
