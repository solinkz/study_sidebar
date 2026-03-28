import type { SidebarNode } from "@/components/project-sidebar/types";

export const sidebarData: SidebarNode[] = [
  {
    id: "pinned",
    label: "Pinned",
    type: "section",
    children: [
      {
        id: "workspace-overview",
        label: "Workspace Overview",
        type: "item",
        icon: "LayoutDashboard",
        pinned: true,
      },
      {
        id: "model-comparison",
        label: "Model Comparison",
        type: "item",
        icon: "Bot",
        pinned: true,
        badge: "New",
      },
    ],
  },
  
  {
    id: "research",
    label: "Research",
    type: "folder",
    icon: "FolderOpen",
    children: [
      {
        id: "user-interview-synthesis",
        label: "User Interview Synthesis",
        type: "item",
        icon: "FileText",
      },
      {
        id: "market-scan-q2",
        label: "Market Scan Q2",
        type: "item",
        icon: "LineChart",
      },
      {
        id: "insight-clustering",
        label: "Insight Clustering",
        type: "item",
        icon: "Sparkles",
      },
    ],
  },
  {
    id: "experiments",
    label: "Experiments",
    type: "folder",
    icon: "FlaskConical",
    children: [
      {
        id: "prompt-routing-test",
        label: "Prompt Routing Test",
        type: "item",
        icon: "GitBranch",
      },
      {
        id: "response-quality-audit",
        label: "Response Quality Audit",
        type: "item",
        icon: "CheckCheck",
      },
      {
        id: "latency-benchmark",
        label: "Latency Benchmark",
        type: "item",
        icon: "Timer",
      },
    ],
  },
  {
    id: "data-views",
    label: "Data Views",
    type: "folder",
    icon: "Database",
    children: [
      {
        id: "sales-dashboard-cleanup",
        label: "Sales Dashboard Cleanup",
        type: "item",
        icon: "BarChart3",
      },
      {
        id: "customer-support-signal-review",
        label:
          "Customer Support Escalation Pattern Review for Enterprise Accounts",
        type: "item",
        icon: "MessagesSquare",
      },
      {
        id: "retention-cohort-review",
        label: "Retention Cohort Review",
        type: "item",
        icon: "Activity",
      },
    ],
  },
  {
    id: "archives",
    label: "Archives",
    type: "folder",
    icon: "Archive",
    children: [
      {
        id: "old-prototype-notes",
        label: "Old Prototype Notes",
        type: "item",
        icon: "NotebookPen",
      },
      {
        id: "2025-exploration",
        label: "2025 Exploration",
        type: "item",
        icon: "Folder",
      },
      {
        id: "deprecated-workflows",
        label: "Deprecated Workflows",
        type: "item",
        icon: "FileArchive",
      },
    ],
  }
];
