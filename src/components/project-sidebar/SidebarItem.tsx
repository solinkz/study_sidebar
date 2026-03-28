import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Archive,
  BarChart3,
  Bot,
  CheckCheck,
  ChevronRight,
  Database,
  FileArchive,
  FileText,
  FlaskConical,
  Folder,
  FolderOpen,
  type LucideIcon,
  GitBranch,
  LayoutDashboard,
  LineChart,
  MessagesSquare,
  NotebookPen,
  PanelsTopLeft,
  Sparkles,
  Timer,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import type {
  SidebarFolderNode,
  SidebarIconName,
  SidebarItemNode,
  SidebarNode,
} from "@/components/project-sidebar/types";

const iconMap: Record<SidebarIconName, LucideIcon> = {
  Activity,
  Archive,
  BarChart3,
  Bot,
  CheckCheck,
  Database,
  FileArchive,
  FileText,
  FlaskConical,
  Folder,
  FolderOpen,
  GitBranch,
  LayoutDashboard,
  LineChart,
  MessagesSquare,
  NotebookPen,
  PanelsTopLeft,
  Sparkles,
  Timer,
};

interface SidebarItemProps {
  node: SidebarItemNode | SidebarFolderNode;
  collapsed: boolean;
  depth?: number;
  activeItemId: string;
  expandedFolderIds: Set<string>;
  onSelectItem: (itemId: string) => void;
  onToggleFolder: (folder: SidebarFolderNode) => void;
}

function branchContainsActive(node: SidebarNode, activeItemId: string): boolean {
  if (node.type === "item") {
    return node.id === activeItemId;
  }

  return node.children.some((child) => branchContainsActive(child, activeItemId));
}

export function SidebarItem({
  node,
  collapsed,
  depth = 0,
  activeItemId,
  expandedFolderIds,
  onSelectItem,
  onToggleFolder,
}: SidebarItemProps) {
  const isFolder = node.type === "folder";
  const isExpanded = isFolder && expandedFolderIds.has(node.id);
  const isItemActive = node.type === "item" && activeItemId === node.id;
  const isBranchActive = isFolder && branchContainsActive(node, activeItemId);
  const Icon = iconMap[node.icon] ?? Folder;
  const shouldShowChildren = isFolder && !collapsed && isExpanded;
  const depthPadding = collapsed ? 0 : depth * 14;

  const handleClick = () => {
    if (node.type === "folder") {
      onToggleFolder(node);
      return;
    }

    onSelectItem(node.id);
  };

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "group flex w-full items-center rounded-2xl border border-transparent text-left transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
          collapsed
            ? "justify-center px-0 py-2.5"
            : "justify-between px-3 py-2.5",
          (isItemActive || isBranchActive) &&
            "border-sidebar-border/80 bg-sidebar-accent text-sidebar-accent-foreground shadow-sm",
          !isItemActive &&
            !isBranchActive &&
            "text-sidebar-foreground/72 hover:border-sidebar-border/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
        )}
        style={collapsed ? undefined : { paddingLeft: 12 + depthPadding }}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ease-out",
              isItemActive || isBranchActive
                ? "bg-primary/12 text-primary dark:bg-primary/18"
                : "bg-sidebar-accent/70 text-sidebar-foreground/70 group-hover:bg-sidebar-accent",
            )}
          >
            <Icon className="size-4" />
          </span>

          {!collapsed ? (
            <span className="min-w-0 space-y-1">
              <span className="block truncate text-[13px] font-medium">
                {node.label}
              </span>
              {node.pinned ? (
                <span className="block text-[11px] text-muted-foreground">
                  Pinned for quick access
                </span>
              ) : null}
            </span>
          ) : null}
        </span>

        {!collapsed ? (
          <span className="ml-2 flex shrink-0 items-center gap-2">
            {node.badge ? <Badge>{node.badge}</Badge> : null}
            {isFolder ? (
              <ChevronRight
                className={cn(
                  "size-4 text-muted-foreground transition-transform duration-200 ease-out",
                  isExpanded && "rotate-90",
                )}
              />
            ) : null}
          </span>
        ) : null}
      </button>

      <AnimatePresence initial={false}>
        {shouldShowChildren ? (
          <motion.div
            key={`${node.id}-children`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-1 pl-2">
              {node.children.length > 0 ? (
                node.children
                  .filter((child): child is SidebarItemNode | SidebarFolderNode => child.type !== "section")
                  .map((child) => (
                    <SidebarItem
                      key={child.id}
                      node={child}
                      collapsed={collapsed}
                      depth={depth + 1}
                      activeItemId={activeItemId}
                      expandedFolderIds={expandedFolderIds}
                      onSelectItem={onSelectItem}
                      onToggleFolder={onToggleFolder}
                    />
                  ))
              ) : (
                <div
                  className="rounded-2xl border border-dashed border-sidebar-border/80 bg-sidebar-accent/30 px-3 py-3 text-xs text-muted-foreground"
                  style={{ marginLeft: 26 + depthPadding }}
                >
                  Empty folder placeholder. This is intentionally simple so you can
                  decide later whether empty states belong in the study.
                </div>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
