import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { ProjectSidebar } from "@/components/project-sidebar/ProjectSidebar";
import { sidebarData } from "@/components/project-sidebar/sidebar-data";

type Theme = "light" | "dark";

function App() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,97,255,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(43,181,139,0.08),transparent_24%),linear-gradient(180deg,rgba(15,23,42,0.03),transparent_42%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(102,119,255,0.16),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(45,212,191,0.12),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgba(130,140,170,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(130,140,170,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        className="absolute right-6 top-6 z-20 md:right-8 md:top-8"
      />

      <ProjectSidebar
        data={sidebarData}
        workspaceLabel="Atlas Lab"
        defaultActiveId="customer-support-signal-review"
      />
  
    </main>
  );
}

export default App;
