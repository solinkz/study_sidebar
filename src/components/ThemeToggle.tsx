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
        "h-11 w-11 rounded-2xl border-border/70 bg-card/80 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-card/70",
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
