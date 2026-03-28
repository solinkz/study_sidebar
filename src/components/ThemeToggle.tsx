import { MoonStar, SunMedium } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({
  theme,
  onToggle,
  className,
}: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <Button
      variant="outline"
      size="icon"
      className={cn(
        "h-11 w-11 rounded-2xl border-zinc-200 bg-white/80 text-zinc-700 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:supports-[backdrop-filter]:bg-zinc-900/70",
        className,
      )}
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className="relative flex items-center justify-center">
        <SunMedium
          className={cn(
            "size-4 transition-all duration-200 ease-out",
            isDark ? "scale-75 opacity-0" : "scale-100 opacity-100",
          )}
        />
        <MoonStar
          className={cn(
            "absolute size-4 transition-all duration-200 ease-out",
            isDark ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        />
      </span>
    </Button>
  );
}
