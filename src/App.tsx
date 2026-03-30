import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { ProjectSidebar } from "@/components/project-sidebar/ProjectSidebar";
import { sidebarData } from "@/components/project-sidebar/sidebar-data";

type Theme = "light" | "dark";

function App() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;

    const faviconHref =
      theme === "dark" ? "/logo/icon-dark.svg" : "/logo/icon.svg";
    let favicon = document.getElementById("app-favicon") as HTMLLinkElement | null;

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.id = "app-favicon";
      favicon.rel = "icon";
      favicon.type = "image/svg+xml";
      document.head.appendChild(favicon);
    }

    favicon.href = faviconHref;
  }, [theme]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-100 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">

      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        className="absolute right-6 top-6 z-20 md:right-8 md:top-8"
      />

      <div className="flex min-h-screen">
        <ProjectSidebar
          data={sidebarData}
          workspaceLabel="Atlas Lab"
          defaultActiveId="customer-support-signal-review"
        />
      </div>

      <Analytics />
    </main>
  );
}

export default App;
