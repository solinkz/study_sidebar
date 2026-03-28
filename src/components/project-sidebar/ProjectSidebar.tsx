import { useState } from "react";
import {
  Command,
  PanelLeftClose,
  PanelLeftOpen,
  PanelsTopLeft,
  Search,
} from "lucide-react";

import { SidebarItem } from "@/components/project-sidebar/SidebarItem";
import { SidebarSection } from "@/components/project-sidebar/SidebarSection";
import type {
  ProjectSidebarProps,
  SidebarFolderNode,
  SidebarNode,
} from "@/components/project-sidebar/types";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// Walk the tree until we find the active item, then return the folder ids that
// lead to it. That lets the sidebar reopen the correct branch on first render.
function collectFolderIds(
  nodes: SidebarNode[],
  targetId: string,
  trail: string[] = [],
): string[] {
  for (const node of nodes) {
    if (node.type === "item" && node.id === targetId) {
      return trail;
    }

    if ((node.type === "folder" || node.type === "section") && node.children) {
      const nextTrail = node.type === "folder" ? [...trail, node.id] : trail;
      const found = collectFolderIds(node.children, targetId, nextTrail);

      if (found.length) {
        return found;
      }
    }
  }

  return [];
}

function getInitialExpandedFolders(
  data: SidebarNode[],
  defaultActiveId: string,
): Set<string> {
  // The starter opens a couple of folders so the scaffold does not feel empty,
  // then adds the active item's ancestry to guarantee the current location is visible.
  const openFolders = new Set<string>(["research", "experiments"]);

  collectFolderIds(data, defaultActiveId).forEach((folderId) => {
    openFolders.add(folderId);
  });

  return openFolders;
}

export function ProjectSidebar({
  data,
  workspaceLabel = "Atlas Lab",
  defaultActiveId = "customer-support-signal-review",
  defaultCollapsed = false,
}: ProjectSidebarProps) {
  // Core study state:
  // - `collapsed` controls the whole sidebar width / icon rail mode
  // - `activeItemId` tracks the selected project row
  // - `expandedFolderIds` remembers which tree branches are open
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [activeItemId, setActiveItemId] = useState(defaultActiveId);
  const [expandedFolderIds, setExpandedFolderIds] = useState(() =>
    getInitialExpandedFolders(data, defaultActiveId),
  );

  const handleFolderToggle = (folder: SidebarFolderNode) => {
    // In collapsed mode we restore the full sidebar first so the nested state is
    // legible. The folder openness itself is still preserved while collapsed.
    if (collapsed) {
      setCollapsed(false);
    }

    setExpandedFolderIds((current) => {
      const next = new Set(current);

      if (next.has(folder.id)) {
        next.delete(folder.id);
      } else {
        next.add(folder.id);
      }

      return next;
    });
  };

  // The data model supports both explicit "section" wrappers and regular top-level
  // nodes. We split them here so the render tree can keep the layout simple.
  const sectionNodes = data.filter((node) => node.type === "section");
  const primaryNodes = data.filter((node) => node.type !== "section");

  return (
    <aside
      className={cn(
        "relative flex h-screen shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 text-zinc-950 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100",
        collapsed ? "w-[92px]" : "w-[328px]",
      )}
    >
      <button
        type="button"
        onClick={() => setCollapsed((current) => !current)}
        className="absolute right-4 top-5 z-20 flex size-10 translate-x-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-colors duration-200 ease-out hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-950"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <PanelLeftOpen className="size-4" />
        ) : (
          <PanelLeftClose className="size-4" />
        )}
      </button>

      <div className="relative flex h-full flex-col">
        {/* Header area: temporary study logo plus the two primary entry actions. */}
        <div className={cn("space-y-4 px-4 pb-4 pt-5", collapsed && "px-3")}>
          <div
            className={cn(
              "flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/85 px-3 py-3 text-zinc-950 shadow-sm transition-all duration-200 ease-out dark:border-zinc-800 dark:bg-zinc-900/85 dark:text-zinc-100",
              collapsed && "justify-center px-0",
            )}
            title={workspaceLabel}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950">
              <PanelsTopLeft className="size-4" />
            </div>

            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">IX Study</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Sidebar interaction archive
                </p>
              </div>
            ) : (
              <span className="text-xs font-semibold tracking-[0.18em]">IX</span>
            )}

            <span className="sr-only">{workspaceLabel}</span>
          </div>

          <div className={cn("space-y-2", collapsed && "space-y-3")}>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start rounded-2xl",
                collapsed && "h-10 justify-center px-0",
              )}
            >
              <Search className="size-4" />
              {!collapsed ? <span>Search projects</span> : null}
            </Button>

            <Button
              className={cn(
                "w-full justify-start rounded-2xl shadow-sm",
                collapsed && "h-10 justify-center px-0",
              )}
            >
              <Command className="size-4" />
              {!collapsed ? <span>New Project</span> : null}
            </Button>
          </div>
        </div>

        <Separator className="bg-zinc-200 dark:bg-zinc-800" />

        {/* Main navigation area: pinned sections first, then the rest of the project tree. */}
        <ScrollArea className="relative min-h-0 flex-1 px-4 py-4">
          <div className={cn("space-y-5 pb-4", collapsed && "px-0")}>
            {sectionNodes.map((section) => (
              <SidebarSection
                key={section.id}
                node={section}
                collapsed={collapsed}
                activeItemId={activeItemId}
                expandedFolderIds={expandedFolderIds}
                onSelectItem={setActiveItemId}
                onToggleFolder={handleFolderToggle}
              />
            ))}

            {primaryNodes.length > 0 ? (
              <div className="space-y-1.5">
                {primaryNodes.map((node) => (
                  <SidebarItem
                    key={node.id}
                    node={node}
                    collapsed={collapsed}
                    activeItemId={activeItemId}
                    expandedFolderIds={expandedFolderIds}
                    onSelectItem={setActiveItemId}
                    onToggleFolder={handleFolderToggle}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
