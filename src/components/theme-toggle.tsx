"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-all duration-200 group"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <Sun
        className={`absolute size-[16px] text-amber-500 transition-all duration-300 ${isDark
          ? "opacity-0 rotate-90 scale-0"
          : "opacity-100 rotate-0 scale-100"
          }`}
      />
      <Moon
        className={`absolute size-[16px] text-indigo-400 transition-all duration-300 ${isDark
          ? "opacity-100 rotate-0 scale-100"
          : "opacity-0 -rotate-90 scale-0"
          }`}
      />
    </button>
  );
};

export default ThemeToggle;
