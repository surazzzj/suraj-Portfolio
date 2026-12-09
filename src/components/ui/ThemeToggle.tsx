"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const THEME_EVENT = "sr-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.classList.contains("dark")
    ? "dark"
    : "light";
}

function getServerThemeSnapshot(): Theme | null {
  return null;
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  function toggleTheme() {
    const currentlyDark = document.documentElement.classList.contains("dark");
    const nextTheme: Theme = currentlyDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("sr-theme", nextTheme);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      title={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      className={cn(
        "relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary cursor-pointer",
        className
      )}
    >
      <Sun
        className={cn(
          "h-4 w-4 transition-all duration-300",
          theme === "dark"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 -rotate-90 opacity-0 absolute"
        )}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          "h-4 w-4 transition-all duration-300",
          theme === "light" || theme === null
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-90 opacity-0 absolute"
        )}
        aria-hidden="true"
      />
    </button>
  );
}
