export type SidebarIconName =
  | "Activity"
  | "Archive"
  | "BarChart3"
  | "Bot"
  | "CheckCheck"
  | "Database"
  | "FileArchive"
  | "FileText"
  | "FlaskConical"
  | "Folder"
  | "FolderOpen"
  | "GitBranch"
  | "LayoutDashboard"
  | "LineChart"
  | "MessagesSquare"
  | "NotebookPen"
  | "PanelsTopLeft"
  | "Sparkles"
  | "Timer";

interface SidebarBaseNode {
  id: string;
  label: string;
  type: "section" | "folder" | "item";
  icon?: SidebarIconName;
  badge?: string;
  pinned?: boolean;
  children?: SidebarNode[];
}

export interface SidebarSectionNode extends SidebarBaseNode {
  type: "section";
  children: SidebarNode[];
}

export interface SidebarFolderNode extends SidebarBaseNode {
  type: "folder";
  icon: SidebarIconName;
  children: SidebarNode[];
}

export interface SidebarItemNode extends SidebarBaseNode {
  type: "item";
  icon: SidebarIconName;
}

export type SidebarNode =
  | SidebarSectionNode
  | SidebarFolderNode
  | SidebarItemNode;

export interface ProjectSidebarProps {
  data: SidebarNode[];
  workspaceLabel?: string;
  defaultActiveId?: string;
  defaultCollapsed?: boolean;
}
