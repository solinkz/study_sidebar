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
  FolderClosed,
  FolderOpen,
  type LucideIcon,
  GitBranch,
  LayoutDashboard,
  LineChart,
  MessagesSquare,
  NotebookPen,
  PanelsTopLeft,
  PinOff,
  Plus,
  Sparkles,
  Timer,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import type {
  SidebarFolderNode,
  SidebarIconName,
  SidebarItemNode,
  SidebarNode,
} from "@/components/project-sidebar/types";

// The sidebar data stores icon names as strings, so this map translates the
// serializable data shape into real Lucide components at render time.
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

// Folder rows should look active whenever one of their descendants is active.
// This recursive helper is what gives parent branches their highlighted state.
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
  // These derived flags separate "what this node is" from "how it should look".
  const isFolder = node.type === "folder";
  const isPinnedStudy = node.type === "item" && node.pinned;
  const isExpanded = isFolder && expandedFolderIds.has(node.id);
  const isItemActive = node.type === "item" && activeItemId === node.id;
  const isBranchActive = isFolder && branchContainsActive(node, activeItemId);
  // `Folder` is the safe default for any serialized icon name we do not explicitly map.
  // That matters here because expanding `Archives` reveals child rows that can also use
  // folder-like icons, and we never want that render path to crash on an unknown key.
  const Icon = iconMap[node.icon] ?? Folder;
  const visibleChildren = isFolder
    ? node.children.filter(
        (child): child is SidebarItemNode | SidebarFolderNode =>
          child.type !== "section",
      )
    : [];
  const shouldShowChildren = isFolder && !collapsed && isExpanded;
  const shouldShowGuide = shouldShowChildren && visibleChildren.length > 0;
  const depthPadding = collapsed ? 0 : depth * 14;

  // Folder clicks toggle the branch. Item clicks mark that item as the active destination.
  const handleClick = () => {
    if (node.type === "folder") {
      onToggleFolder(node);
      return;
    }

    onSelectItem(node.id);
  };

  return (
    <div>
      <div className="group/sidebar-item relative">
        {/* This is the shared row shell for both leaf items and folders.
            The row owns hover, active, collapsed, and focus styling. */}
        <motion.button
          type="button"
          onClick={handleClick}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "group flex w-full items-center rounded-2xl border border-transparent text-left transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900",
            collapsed
              ? "justify-center px-0 py-2.5"
              : "justify-between px-3 py-2.5",
            isItemActive &&
              "border-zinc-200 bg-zinc-200/50 text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100",
            !isItemActive &&
              "text-zinc-600 hover:border-zinc-200 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100",
          )}
        >
          {/* Left cluster: icon plus the text label. In collapsed mode the text is
              removed, leaving the icon as the primary wayfinding cue. */}
          <span className={cn(
            "flex min-w-0 items-center transition-[gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed ? "gap-0" : "gap-3",
          )}>
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ease-out",
                isItemActive || isBranchActive
                  ? "bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-200/70 text-zinc-500 group-hover/sidebar-item:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:group-hover/sidebar-item:bg-zinc-700",
              )}
            >
              {isFolder && node.icon !== "Archive" ? (
                isExpanded ? (
                  <FolderOpen className="size-4 transition-transform duration-200 ease-out group-hover/sidebar-item:-rotate-3 group-hover/sidebar-item:scale-110" />
                ) : (
                  <FolderClosed className="size-4 transition-transform duration-200 ease-out group-hover/sidebar-item:-rotate-6 group-hover/sidebar-item:scale-110" />
                )
              ) : isFolder && node.icon === "Archive" ? (
                <Archive className="size-4 transition-transform duration-200 ease-out group-hover/sidebar-item:-translate-y-px group-hover/sidebar-item:scale-110" />
              ) : (
                <Icon className="size-4" />
              )}
            </span>

            <span className={cn(
              "min-w-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              collapsed ? "w-0 overflow-hidden opacity-0" : "opacity-100",
            )}>
              <span className="block truncate whitespace-nowrap text-[13px] font-medium">
                {node.label}
              </span>
            </span>
          </span>

          {/* Right cluster: optional badge plus the chevron affordance for folders.
              This disappears in collapsed mode to keep the rail visually clean. */}
          <span className={cn(
            "flex shrink-0 items-center gap-2 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed ? "w-0 overflow-hidden opacity-0" : "ml-2 opacity-100",
          )}>
            {node.badge ? (
              <Badge className={cn(
                "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-700/20",
                isPinnedStudy && "transition-transform duration-150 ease-out group-hover/sidebar-item:-translate-x-6",
              )}>
                {node.badge}
              </Badge>
            ) : null}
            {isFolder ? <span className="w-5" aria-hidden="true" /> : null}
            {isFolder ? (
              <ChevronRight
                className={cn(
                  "size-4 text-zinc-400 transition-transform duration-200 ease-out dark:text-zinc-500",
                  isExpanded && "rotate-90",
                )}
              />
            ) : null}
          </span>
        </motion.button>

        {!collapsed && isPinnedStudy ? (
          <TooltipProvider delayDuration={80}>
            <Tooltip>
              <TooltipTrigger asChild>
                <motion.button
                  type="button"
                  aria-label={`Unpin ${node.label}`}
                  initial={false}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                  className="absolute right-3 top-1/2 z-10 flex size-5 -translate-y-1/2 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-500 opacity-0 pointer-events-none scale-95 translate-x-1 transition-all duration-150 ease-out group-hover/sidebar-item:pointer-events-auto group-hover/sidebar-item:translate-x-0 group-hover/sidebar-item:scale-100 group-hover/sidebar-item:opacity-100 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900"
                >
                  <motion.span
                    initial={false}
                    className="flex items-center justify-center"
                    whileHover={{ rotate: -10, scale: 1.05 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PinOff className="size-3.5" />
                  </motion.span>
                </motion.button>
              </TooltipTrigger>
              <TooltipContent side="top" align="end">
                Unpin this study
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : null}

        {!collapsed && isFolder ? (
          <motion.button
            type="button"
            aria-label={`Add to ${node.label}`}
            initial={false}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.9, rotate: 90 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            className="absolute right-9 top-1/2 z-10 flex size-5 -translate-y-1/2 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-500 opacity-0 pointer-events-none scale-95 transition-all duration-150 ease-out group-hover/sidebar-item:pointer-events-auto group-hover/sidebar-item:scale-100 group-hover/sidebar-item:opacity-100 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900"
          >
            <Plus className="size-3.5" />
          </motion.button>
        ) : null}
      </div>

      <AnimatePresence initial={false}>
        {shouldShowChildren ? (
          // Nested rows only render when the folder is open and the sidebar is expanded.
          // Framer Motion handles the height/opacity reveal so the hierarchy feels smoother.
          <motion.div
            key={`${node.id}-children`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative pt-1 pl-8">
              {/* The guide line is a single branch-level decoration, not a per-row border.
                  Keeping it inside the animated wrapper makes it reveal and collapse with
                  the children while still respecting recursive folder indentation. */}
              {shouldShowGuide ? (
                <div
                  aria-hidden="true"
                  className="absolute top-0 -mt-4 bottom-3 border-l border-double border-zinc-300/90 dark:border-zinc-600/90"
                  style={{ left: 28 + depthPadding }}
                />
              ) : null}

              <div className="space-y-1 pl-2">
                {visibleChildren.length > 0 ? (
                // Children recurse through the same component so nested folders
                // automatically inherit the exact same row behavior and styling.
                visibleChildren.map((child) => (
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
                // Empty folders still get a minimal placeholder so you can decide
                // later whether empty states belong in the final study.
                <div
                  className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-100/80 px-3 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400"
                  style={{ marginLeft: 26 + depthPadding }}
                >
                  Empty folder placeholder. This is intentionally simple so you can
                  decide later whether empty states belong in the study.
                </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
