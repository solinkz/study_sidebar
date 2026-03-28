import { useState } from "react";
import {
  CircleHelp,
  Command,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings2,
  Sparkles,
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

interface UtilityAction {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function ProjectSidebar({
  data,
  workspaceLabel = "Atlas Lab",
  defaultActiveId = "customer-support-signal-review",
  defaultCollapsed = false,
}: ProjectSidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [activeItemId, setActiveItemId] = useState(defaultActiveId);
  const [expandedFolderIds, setExpandedFolderIds] = useState(() =>
    getInitialExpandedFolders(data, defaultActiveId),
  );

  const utilityActions: UtilityAction[] = [
    { id: "settings", label: "Settings", icon: Settings2 },
    { id: "help", label: "Help", icon: CircleHelp },
  ];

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

  const sectionNodes = data.filter((node) => node.type === "section");
  const primaryNodes = data.filter((node) => node.type !== "section");

  return (
    <aside
      className={cn(
        "relative flex h-screen overflow-y-auto shrink-0 flex-col border-r border-sidebar-border/70 bg-sidebar/92 text-sidebar-foreground transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-xl",
        collapsed ? "w-21.5" : "w-82",
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(89,104,255,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent_16%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(123,137,255,0.16),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent_14%)]" />

      <div className="relative flex h-full flex-col">
        <div className={cn("space-y-4 px-4 pb-4 pt-5", collapsed && "px-3")}>
          <div
            className={cn(
              "flex items-center gap-3 rounded-2xl border border-sidebar-border/70 bg-sidebar-accent/55 px-3 py-3 shadow-sm transition-all duration-200 ease-out",
              collapsed && "justify-center px-0",
            )}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary dark:bg-primary/18">
              <Sparkles className="size-4" />
            </div>

            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{workspaceLabel}</p>
                <p className="text-xs text-muted-foreground">
                  Project View Sidebar
                </p>
              </div>
            ) : null}
          </div>

          <div className={cn("space-y-2", collapsed && "space-y-3")}>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start rounded-2xl border-sidebar-border/70 bg-background/40 text-muted-foreground hover:bg-sidebar-accent",
                collapsed && "h-10 px-0",
              )}
            >
              <Search className="size-4" />
              {!collapsed ? <span>Search projects</span> : null}
            </Button>

            <Button
              className={cn(
                "w-full justify-start rounded-2xl shadow-sm",
                collapsed && "h-10 px-0",
              )}
            >
              <Command className="size-4" />
              {!collapsed ? <span>New Project</span> : null}
            </Button>
          </div>
        </div>

        <Separator className="bg-sidebar-border/65" />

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

        <Separator className="bg-sidebar-border/65" />

        <div className={cn("space-y-2 px-4 py-4", collapsed && "px-3")}>
          {utilityActions.map((action) => {
            const ActionIcon = action.icon;

            return (
              <button
                key={action.id}
                type="button"
                className={cn(
                  "flex w-full items-center rounded-2xl border border-transparent text-muted-foreground transition-all duration-200 ease-out hover:border-sidebar-border/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
                  collapsed
                    ? "justify-center px-0 py-2.5"
                    : "justify-start gap-3 px-3 py-2.5",
                )}
              >
                <span className="flex size-8 items-center justify-center rounded-xl bg-sidebar-accent/70">
                  <ActionIcon className="size-4" />
                </span>
                {!collapsed ? <span className="text-sm">{action.label}</span> : null}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setCollapsed((current) => !current)}
            className={cn(
              "flex w-full items-center rounded-2xl border border-sidebar-border/70 bg-sidebar-accent/45 transition-all duration-200 ease-out hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
              collapsed
                ? "justify-center px-0 py-2.5"
                : "justify-between gap-3 px-3 py-2.5",
            )}
          >
            <span className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-xl bg-background/70 text-sidebar-foreground">
                {collapsed ? (
                  <PanelLeftOpen className="size-4" />
                ) : (
                  <PanelLeftClose className="size-4" />
                )}
              </span>
              {!collapsed ? (
                <span className="text-sm font-medium text-sidebar-foreground">
                  Collapse sidebar
                </span>
              ) : null}
            </span>

            {!collapsed ? (
              <span className="text-xs text-muted-foreground">Shift focus</span>
            ) : null}
          </button>

          {/* TODO: When you are ready to refine collapsed mode, wrap each compact row
              with the shadcn Tooltip primitives that are already scaffolded. */}
        </div>
      </div>
    </aside>
  );
}
