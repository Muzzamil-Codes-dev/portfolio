"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const bright = mounted && resolvedTheme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-label="Light mode"
      aria-checked={bright}
      title={bright ? "Switch to dark mode" : "Switch to light mode"}
      onClick={() => setTheme(bright ? "dark" : "light")}
      className="group grid h-11 w-16 shrink-0 place-items-center rounded-full"
    >
      <span className="block h-8 w-16 rounded-full bg-[#ffc93c] p-[3px] shadow-inner transition-colors duration-300 dark:bg-[#50535a] dark:ring-1 dark:ring-white/25">
        <span className="relative grid h-[26px] w-[26px] translate-x-8 place-items-center rounded-full bg-gradient-to-b from-white to-[#d9dadc] text-[#2b2d31] shadow-[0_3px_6px_#0005] transition-transform duration-[420ms] ease-[cubic-bezier(.34,1.48,.64,1)] group-active:scale-90 dark:translate-x-0 dark:bg-gradient-to-b dark:from-[#ffdf82] dark:to-[#ffc93c]">
          <Moon aria-hidden className="absolute h-4 w-4 rotate-90 scale-50 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" />
          <Sun aria-hidden className="absolute h-4 w-4 transition-all duration-300 dark:-rotate-90 dark:scale-50 dark:opacity-0" />
        </span>
      </span>
    </button>
  );
}
