# Interaction Study PRD — Project View Sidebar

## 1) Overview

**Study name:** Project View Sidebar\
**Type:** Standalone interaction study\
**Purpose:** Practice building a polished, stateful sidebar UI in isolation, without the complexity of a full product screen.

This study should live on a mostly blank stage and focus only on the sidebar itself: structure, hierarchy, states, layout, and interaction behavior. The stack should use **React + Vite + TypeScript + Tailwind CSS + shadcn/ui**.

## 2) Goal

Build a modern, believable **project navigation sidebar** that feels suitable for an AI or data-tool workspace.

The aim is **not** to build a whole app.\
The aim is to practice:

- structural layout
- visual hierarchy
- hover/active/collapsed states
- nested project navigation
- expansion and collapse behavior
- clean transitions
- theme responsiveness

## 3) Working Principle

This project should be scaffolded so the boring setup work is already done, but the meaningful UI craft is still left to you.

### AI should scaffold:

- project setup
- file structure
- dependency installation
- base page/stage
- sidebar shell
- starter data
- rough component wiring
- basic theme toggle support

### You should focus on:

- final layout refinement
- spacing and hierarchy
- row styling
- interaction polish
- collapse/expand behavior details
- motion tuning
- visual quality of light/dark mode
- any extra nuanced states

## 4) Scope

### In scope

- one isolated sidebar on a blank stage
- a small theme toggle in a screen corner
- project/folder list with nested items
- active, hover, expanded, collapsed states
- sidebar collapse to icon rail
- dummy data for realistic structure
- smooth but restrained transitions

### Out of scope

- full dashboard page
- editor/content area
- backend
- persistence
- auth
- real search logic
- real project creation flow
- full keyboard shortcut system
- mobile responsiveness beyond basic non-broken behavior

## 5) User Story

As a user, I want to browse projects and folders from a compact sidebar, expand sections to reveal nested items, quickly identify my current location, and collapse the sidebar when I want more space.

## 6) Success Criteria

This study is successful if:

- the sidebar looks credible as part of a modern AI/data workspace
- nested navigation feels clear and easy to scan
- expanded and collapsed states are polished
- transitions feel smooth and purposeful
- the component works cleanly in both light and dark mode
- the UI stands well on its own without needing the rest of an app

## 7) Stack

Use this default stack:

- **React**
- **Vite**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Lucide React** for icons
- **Framer Motion**&#x20;

## 8) Scaffold Requirements

The scaffold should generate a **clean starter workspace**, not a fully finished solution.

### The generated scaffold must include:

- a Vite React TypeScript project
- Tailwind configured
- shadcn/ui initialized
- dark mode support scaffolded
- a single study page
- a `ProjectSidebar` component
- a small `ThemeToggle` component
- a dummy data file
- minimal reusable utilities if needed
- clear TODO comments where manual refinement is expected
- professional, generous inline comments explaining the component architecture, state management, and overall wiring to make the codebase easy to understand

### The scaffold should avoid:

- over-polishing the interaction
- solving all animation decisions
- adding too many unrelated components
- designing the whole app around the sidebar
- adding unnecessary backend or routing complexity

## 9) Screen / Stage Layout

The screen should be mostly empty.

### Layout direction

- blank stage background
- sidebar anchored to the left
- generous empty space around it
- theme toggle positioned subtly in a top corner
- optional small label on the stage like “Interaction Study / Project View Sidebar”

### Visual feel

- calm
- modern
- minimal
- credible for AI/data-tool UI
- not decorative for decoration’s sake

## 10) Sidebar Content Structure

The sidebar should include:

### Top area

- workspace label or title
- optional small avatar/logo mark
- search trigger or search field
- primary “New Project” button

### Main navigation area

A believable project tree with:

- folders
- nested project items
- standalone items
- optional pinned area
- optional section dividers

### Bottom or utility area

Optional:

- settings entry
- help entry
- collapse sidebar button

## 11) Core Interactions

The study should support these core behaviors:

### A. Expand / collapse folders

- clicking a folder row reveals nested items
- chevron rotates
- nested items appear smoothly

### B. Select active item

- clicking a project marks it active
- active state should remain obvious in both themes

### C. Hover feedback

- rows should react subtly on hover
- optional quick affordance can appear on hover

### D. Collapse entire sidebar

- sidebar can collapse into a narrow icon rail
- labels disappear cleanly
- icons remain visible
- active state remains understandable
- expanding back restores labels and structure

### E. Theme switching

- user can toggle light/dark mode
- sidebar should remain visually balanced in both

## 12) States to Design

Include support for these states:

- default
- hover
- active
- expanded folder
- collapsed folder
- full sidebar expanded
- full sidebar collapsed
- nested item active
- long label truncation
- optional pinned item
- optional row with badge/dot
- optional empty folder state

## 13) Motion Guidance

Motion should be subtle and structural.

### Good motion principles

- quick folder open/close
- clean icon rotation
- soft reveal for nested rows
- stable layout during collapse/expand
- no overly flashy springiness
- movement should explain hierarchy, not distract

You can use CSS transitions first, and only introduce Framer Motion if you genuinely need more control.

## 14) Visual Guidance

### Design tone

- product-like
- sharp but calm
- clean spacing
- strong hierarchy
- minimal depth
- restrained use of accent color

### Suggested aesthetic

Think:

- AI workspace
- data tool
- internal product system
- modern desktop utility

### Background

- mostly blank
- subtle stage color
- optional faint panel shadow or border
- no surrounding UI clutter

## 15) Dummy Data Requirements

Include realistic dummy data so the sidebar immediately feels usable.

### Suggested shape

Use a simple tree-like structure with:

- section id
- section label
- icon name
- children
- item type
- optional badge
- optional pinned boolean

### Example dummy data

```ts
export const sidebarData = [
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
        id: "support-trends-analysis",
        label: "Support Trends Analysis",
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
  },
]
```

## 16) Suggested File Structure

A clean scaffold could look like this:

```txt
src/
  components/
    project-sidebar/
      ProjectSidebar.tsx
      SidebarSection.tsx
      SidebarItem.tsx
      sidebar-data.ts
      types.ts
  components/ui/
    ...shadcn components
  components/
    ThemeToggle.tsx
  App.tsx
  lib/
    utils.ts
  styles/
    globals.css
```

## 17) Manual Focus Areas

After scaffolding, your work should focus on:

- row spacing and density
- hierarchy between folders and nested items
- hover and active treatment
- collapse animation quality
- icon and text alignment
- empty surrounding stage composition
- dark mode polish
- visual restraint
- whether badges, dots, and dividers add value or noise

## 18) Definition of Done

This interaction study is done when:

- the sidebar works as a standalone piece
- the structure is believable and easy to scan
- folder expansion feels polished
- full collapse/expand feels intentional
- light and dark themes both look solid
- the stage feels presentation-ready for a portfolio
- the result feels like a focused interaction study, not half of a dashboard

## 19) Scaffold Prompt Intent

When using AI-assisted coding, the scaffold request should clearly say:

> Create the starter project, file structure, theme support, component shells, and dummy data for this interaction study. Do not fully solve the visual design or interaction polish. Leave the sidebar functional but intentionally rough enough for manual refinement of layout, styling, states, and transitions. Crucially, include professional and generous inline comments throughout the generated code in the best places possible to explain architecture, state management, and component wiring, so that I can easily understand what everything does.

## 20) Nice-to-Have Extras

Optional, only if they do not overcomplicate the study:

- tooltip labels in collapsed mode
- one pinned section
- one “new” badge
- one long project title for truncation testing
- subtle stage label
- keyboard focus state

