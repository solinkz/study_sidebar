import { Separator } from "@/components/ui/separator";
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
  const items = node.children.filter(
    (child): child is SidebarItemNode | SidebarFolderNode => child.type !== "section",
  );

  if (!items.length) {
    return null;
  }

  return (
    <section className="space-y-3">
      {!collapsed ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {node.label}
            </span>
            <span className="text-[11px] text-muted-foreground/70">
              {items.length}
            </span>
          </div>
          <Separator className="bg-sidebar-border/60" />
        </div>
      ) : (
        <div className="flex justify-center">
          <div
            className={cn(
              "h-1.5 w-1.5 rounded-full bg-sidebar-border/80",
              node.label === "Pinned" && "bg-primary/70",
            )}
          />
        </div>
      )}

      <div className="space-y-1.5">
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
