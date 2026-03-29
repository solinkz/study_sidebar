import { cn } from "@/lib/utils";

import { SidebarItem } from "@/components/project-sidebar/SidebarItem";
import type {
  SidebarFolderNode,
  SidebarItemNode,
  SidebarSectionNode,
} from "@/components/project-sidebar/types";

interface SidebarSectionProps {
  node: SidebarSectionNode;
  collapsed: boolean;
  activeItemId: string;
  expandedFolderIds: Set<string>;
  onSelectItem: (itemId: string) => void;
  onToggleFolder: (folder: SidebarFolderNode) => void;
}

export function SidebarSection({
  node,
  collapsed,
  activeItemId,
  expandedFolderIds,
  onSelectItem,
  onToggleFolder,
}: SidebarSectionProps) {
  // Sections may contain other sections in the raw data, but this renderer only
  // forwards folder/item rows into the visible list.
  const items = node.children.filter(
    (child): child is SidebarItemNode | SidebarFolderNode => child.type !== "section",
  );

  if (!items.length) {
    return null;
  }

  return (
    <section className="space-y-1">
      <div
        className={cn(
          "relative flex items-center px-3",
          collapsed ? "justify-center" : "justify-start",
        )}
      >
        {/* Expanded: section heading + count */}
        <div
          className={cn(
            "flex items-center gap-1 whitespace-nowrap text-left transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed ? "w-0 overflow-hidden opacity-0" : "opacity-100",
          )}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {node.label}
          </span>
          <span className="text-[11px] text-zinc-400 font-semibold dark:text-zinc-500">
            ({items.length})
          </span>
        </div>

        {/* Collapsed: tiny dot marker */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          collapsed ? "opacity-100" : "opacity-0 pointer-events-none",
        )}>
          <div
            className={cn(
              "h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700",
              node.label === "Pinned" &&
                "bg-zinc-900 dark:bg-zinc-100",
            )}
          />
        </div>
      </div>

      {/* The body is just a thin wrapper around the shared row renderer.
          All hover/active/folder interaction behavior stays inside `SidebarItem`. */}
      <div>
        {items.map((child) => (
          <SidebarItem
            key={child.id}
            node={child}
            collapsed={collapsed}
            activeItemId={activeItemId}
            expandedFolderIds={expandedFolderIds}
            onSelectItem={onSelectItem}
            onToggleFolder={onToggleFolder}
          />
        ))}
      </div>
    </section>
  );
}
