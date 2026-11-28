"use client";

import { useEffect, useSyncExternalStore, useCallback } from "react";

export interface UseThemeToggleReturn {
  isDark: boolean;
  isLight: boolean;
  toggleTheme: (onToggle?: (isDark: boolean) => void) => void;
  setTheme: (theme: "dark" | "light") => void;
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  window.addEventListener("storage", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): boolean {
  if (typeof document === "undefined") return true;
  return !document.documentElement.classList.contains("light");
}

function getServerThemeSnapshot(): boolean {
  return true;
}

export function useThemeToggle(): UseThemeToggleReturn {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const savedTheme = localStorage.getItem("md_theme");
    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    } else if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  }, []);

  const setTheme = useCallback((theme: "dark" | "light") => {
    if (typeof document === "undefined") return;
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      try {
        localStorage.setItem("md_theme", "dark");
      } catch {}
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      try {
        localStorage.setItem("md_theme", "light");
      } catch {}
    }
  }, []);

  const toggleTheme = useCallback(
    (onToggle?: (nextDark: boolean) => void) => {
      const nextDarkState = !isDark;
      setTheme(nextDarkState ? "dark" : "light");
      if (onToggle) {
        onToggle(nextDarkState);
      }
    },
    [isDark, setTheme],
  );

  return {
    isDark,
    isLight: !isDark,
    toggleTheme,
    setTheme,
  };
}
