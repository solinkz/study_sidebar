import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  CircleHelp,
  Command,
  LogOut,
  MessageSquareMore,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings2,
  Shield,
  SquarePlus,
  type LucideIcon,
} from "lucide-react";

import { SidebarItem } from "@/components/project-sidebar/SidebarItem";
import { SidebarSection } from "@/components/project-sidebar/SidebarSection";
import type {
  ProjectSidebarProps,
  SidebarFolderNode,
  SidebarNode,
} from "@/components/project-sidebar/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const profileStub = {
  name: "Solomon Rotimi",
  tier: "Free tier",
  initials: "SR",
};

interface ProfileMenuAction {
  label: string;
  icon: LucideIcon;
}

const profileMenuGroups: ProfileMenuAction[][] = [
  [
    { label: "Account settings", icon: Settings2 },
    { label: "Help", icon: CircleHelp },
  ],
  [
    { label: "Give feedback", icon: MessageSquareMore },
    { label: "Terms and privacy", icon: Shield },
  ],
  [{ label: "Logout", icon: LogOut }],
];

const menuEaseOut = [0.22, 1, 0.36, 1] as const;
const menuEaseIn = [0.4, 0, 1, 1] as const;

interface DockActionRowProps {
  collapsed: boolean;
  icon: LucideIcon;
  label: string;
  shortcut: string;
}

function DockActionRow({
  collapsed,
  icon: Icon,
  label,
  shortcut,
}: DockActionRowProps) {
  return (
    <button
      type="button"
      className={cn(
        "group flex w-full items-center rounded-2xl border border-transparent text-left transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 hover:border-zinc-200 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900",
        collapsed ? "justify-center px-0 py-2.5" : "justify-between px-3 py-2.5",
        "text-zinc-600",
      )}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-zinc-200/70 text-zinc-500 transition-colors duration-200 ease-out group-hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:group-hover:bg-zinc-700">
          <Icon className="size-4" />
        </span>

        {!collapsed ? (
          <span className="block truncate text-[13px] font-medium">{label}</span>
        ) : null}
      </span>

      {!collapsed ? (
        <kbd className="inline-flex h-6 items-center gap-1 rounded-lg border border-zinc-200 bg-white/90 px-2 text-[10px] font-semibold tracking-[0.06em] text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-600">
          <Command className="size-3" />
          <span className="leading-none">{shortcut}</span>
        </kbd>
      ) : null}
    </button>
  );
}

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
  // Profile menu state is intentionally local to the sidebar shell:
  // - `profileMenuOpen` controls whether the dock menu is mounted
  // - `highlightedMenuItem` drives the shared sliding hover surface inside it
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [highlightedMenuItem, setHighlightedMenuItem] = useState<string | null>(
    null,
  );
  const [hasScrolledTop, setHasScrolledTop] = useState(false);
  const [hasOverflowBelow, setHasOverflowBelow] = useState(false);
  const [dockHeights, setDockHeights] = useState({ top: 188, bottom: 108 });
  const shouldReduceMotion = useReducedMotion();
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const topDockRef = useRef<HTMLDivElement | null>(null);
  const bottomDockRef = useRef<HTMLDivElement | null>(null);
  // These refs keep the profile controls coordinated:
  // - `profileMenuRef` is used for outside-click dismissal
  // - `profileTriggerRef` lets Escape return focus to the trigger button
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const profileTriggerRef = useRef<HTMLButtonElement | null>(null);
  // The motion presets keep menu opening, item staggering, and hover travel
  // consistent without scattering timing values throughout the render tree.
  const menuCardVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.12, when: "beforeChildren" as const },
        },
        exit: { opacity: 0, transition: { duration: 0.08 } },
      }
    : {
        hidden: { opacity: 0, scale: 0.96, y: 8 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: {
            duration: 0.01,
            ease: menuEaseOut,
            when: "beforeChildren" as const,
            staggerChildren: 0.022,
            delayChildren: 0.01,
          },
        },
        exit: {
          opacity: 0,
          scale: 0.985,
          y: 6,
          transition: { duration: 0.14, ease: menuEaseIn },
        },
      };
  const menuItemVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.1 } },
        exit: { opacity: 0, transition: { duration: 0.08 } },
      }
    : {
        hidden: { opacity: 0, y: 4 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.12, ease: menuEaseOut },
        },
        exit: {
          opacity: 0,
          y: 2,
          transition: { duration: 0.1, ease: menuEaseIn },
        },
      };
  const hoverPillTransition = shouldReduceMotion
    ? { duration: 0.03 }
    : { type: "spring" as const, stiffness: 400, damping: 44, mass: .9 };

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
  const contentPadding = collapsed ? "px-3" : "px-4";

  useEffect(() => {
    setProfileMenuOpen(false);
    setHighlightedMenuItem(null);
  }, [collapsed]);

  useEffect(() => {
    const updateDockHeights = () => {
      setDockHeights({
        top: topDockRef.current?.offsetHeight ?? 188,
        bottom: bottomDockRef.current?.offsetHeight ?? 108,
      });
    };

    updateDockHeights();

    const observer = new ResizeObserver(updateDockHeights);

    if (topDockRef.current) {
      observer.observe(topDockRef.current);
    }

    if (bottomDockRef.current) {
      observer.observe(bottomDockRef.current);
    }

    return () => observer.disconnect();
  }, [collapsed, profileMenuOpen]);

  useEffect(() => {
    const scrollRoot = scrollAreaRef.current;
    const viewport = scrollRoot?.querySelector(
      "[data-radix-scroll-area-viewport]",
    ) as HTMLElement | null;

    if (!viewport) {
      return;
    }

    const updateScrollChrome = () => {
      setHasScrolledTop(viewport.scrollTop > 4);
      setHasOverflowBelow(
        viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 4,
      );
    };

    updateScrollChrome();
    viewport.addEventListener("scroll", updateScrollChrome, { passive: true });

    const observer = new ResizeObserver(updateScrollChrome);
    observer.observe(viewport);

    if (viewport.firstElementChild instanceof HTMLElement) {
      observer.observe(viewport.firstElementChild);
    }

    window.addEventListener("resize", updateScrollChrome);
    const frame = requestAnimationFrame(updateScrollChrome);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", updateScrollChrome);
      viewport.removeEventListener("scroll", updateScrollChrome);
    };
  }, [collapsed, expandedFolderIds]);

  useEffect(() => {
    if (!profileMenuOpen) {
      setHighlightedMenuItem(null);
    }
  }, [profileMenuOpen]);

  useEffect(() => {
    if (!profileMenuOpen) {
      return;
    }

    // While the profile menu is open, clicking anywhere outside the menu/trigger
    // closes it, and Escape closes it then restores focus back to the trigger.
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        profileMenuRef.current?.contains(target) ||
        profileTriggerRef.current?.contains(target)
      ) {
        return;
      }

      setProfileMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      setProfileMenuOpen(false);
      profileTriggerRef.current?.focus();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

  return (
    <aside
      className={cn(
        "relative flex h-screen shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 text-zinc-950 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100",
        collapsed ? "w-22" : "w-82",
      )}
    >
      <div className="relative flex h-full flex-col">
        <div
          ref={topDockRef}
          className={cn(
            "absolute inset-x-0 top-0 z-20 bg-zinc-50 transition-colors duration-200 ease-out dark:bg-zinc-900",
          )}
        >
          {/* The top chrome is fixed, but visually merged with the list so the
              separation only becomes obvious when content scrolls beneath it. */}
          <div className={cn("space-y-4 pb-4 pt-5", contentPadding)}>
            <div
              className={cn(
                "flex items-center justify-between gap-3 py-3 pl-3 transition-all duration-200 ease-out dark:text-zinc-100",
                collapsed && "justify-center px-0",
              )}
              title={workspaceLabel}
            >
              {!collapsed ? (
                <img
                  src="/logo/logo.svg"
                  alt="IX Study"
                  className="h-6 w-auto max-w-28 object-contain transition-[filter] duration-200 ease-out dark:invert"
                />
              ) : null}

              <button
                type="button"
                onClick={() => setCollapsed((current) => !current)}
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600  transition-colors duration-200 ease-out hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-950"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <PanelLeftOpen className="size-4" />
                ) : (
                  <PanelLeftClose className="size-4" />
                )}
              </button>

              <span className="sr-only">{workspaceLabel}</span>
            </div>

            <div>
              <DockActionRow
                collapsed={collapsed}
                icon={Search}
                label="Search projects"
                shortcut="K"
              />
              <DockActionRow
                collapsed={collapsed}
                icon={SquarePlus}
                label="New Project"
                shortcut="N"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-zinc-200 transition-opacity duration-200 ease-out dark:bg-zinc-800",
              hasScrolledTop ? "opacity-100" : "opacity-0",
            )}
          />
        </div>

        {/* Main navigation area: pinned sections first, then the rest of the project tree. */}
        <ScrollArea ref={scrollAreaRef} className="absolute inset-0">
          <div
            className={cn("space-y-5", contentPadding)}
            style={{
              paddingTop: dockHeights.top + 10,
              paddingBottom: dockHeights.bottom + 16,
            }}
          >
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
              <div className="space-y-1">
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

        <div
          ref={bottomDockRef}
          className={cn(
            "absolute inset-x-0 bottom-0 z-20 bg-zinc-50 transition-colors duration-200 ease-out dark:bg-zinc-900",
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-px bg-zinc-200 transition-opacity duration-200 ease-out dark:bg-zinc-800",
              hasOverflowBelow ? "opacity-100" : "opacity-0",
            )}
          />

          <div className={cn("pb-4 pt-3", contentPadding)}>
            <div className="relative">
              <AnimatePresence initial={false}>
                {profileMenuOpen ? (
                  // This floating panel is the profile menu itself. It opens upward
                  // from the dock trigger and owns the menu-card motion treatment.
                  <motion.div
                    ref={profileMenuRef}
                    role="menu"
                    variants={menuCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onMouseLeave={() => setHighlightedMenuItem(null)}
                    className="absolute bottom-12 -right-2 z-30 mb-3 w-56 origin-bottom-right rounded-2xl border border-zinc-200 bg-white/96 p-1.5 shadow-[0_20px_50px_-25px_rgba(24,24,27,0.55)] supports-[backdrop-filter]:bg-white/88 supports-[backdrop-filter]:backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/96 dark:supports-[backdrop-filter]:bg-zinc-900/88"
                  >
                    <LayoutGroup id="profile-menu-hover">
                      {profileMenuGroups.map((group, groupIndex) => (
                        <div key={group[0].label}>
                          {group.map(({ label, icon: Icon }) => {
                            const isHighlighted = highlightedMenuItem === label;

                            return (
                              // Each menu item participates in two interactions:
                              // entry stagger on open, and the shared hover pill
                              // that glides between rows as the pointer moves.
                              <motion.button
                                key={label}
                                type="button"
                                role="menuitem"
                                variants={menuItemVariants}
                                onClick={() => setProfileMenuOpen(false)}
                                onMouseEnter={() => setHighlightedMenuItem(label)}
                                onFocus={() => setHighlightedMenuItem(label)}
                                className="relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-zinc-600 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-zinc-300 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900"
                              >
                                {isHighlighted ? (
                                  <motion.div
                                    layoutId="profile-menu-hover-pill"
                                    className="absolute inset-0 rounded-xl bg-zinc-100 dark:bg-zinc-800"
                                    transition={hoverPillTransition}
                                  />
                                ) : null}

                                <Icon
                                  className={cn(
                                    "relative z-10 size-4 shrink-0 transition-colors duration-150 ease-out",
                                    isHighlighted
                                      ? "text-zinc-600 dark:text-zinc-300"
                                      : "text-zinc-400 dark:text-zinc-500",
                                  )}
                                />
                                <span
                                  className={cn(
                                    "relative z-10 transition-colors duration-150 ease-out",
                                    isHighlighted
                                      ? "text-zinc-950 dark:text-zinc-100"
                                      : "text-zinc-600 dark:text-zinc-300",
                                  )}
                                >
                                  {label}
                                </span>
                              </motion.button>
                            );
                          })}

                          {groupIndex < profileMenuGroups.length - 1 ? (
                            <motion.div
                              variants={menuItemVariants}
                              className="-mx-1.5 my-1 h-px bg-zinc-200 dark:bg-zinc-800"
                            />
                          ) : null}
                        </div>
                      ))}
                    </LayoutGroup>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div
                className={cn(
                  "flex items-center rounded-2xl border border-transparent text-zinc-700 transition-colors duration-200 ease-out dark:text-zinc-200",
                  collapsed ? "justify-between px-2.5 py-2" : "justify-between px-3 py-2.5",
                )}
              >
                {/* Left side of the fixed profile dock: avatar plus identity copy.
                    In collapsed mode the text is removed and only the avatar remains. */}
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-pink-500 text-[13px] font-semibold text-white ">
                    {profileStub.initials}
                  </div>

                  {!collapsed ? (
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-zinc-900 dark:text-zinc-100">
                        {profileStub.name}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400 dark:text-zinc-500">
                        {profileStub.tier}
                      </p>
                    </div>
                  ) : null}
                </div>

                {/* Right side of the dock: the trigger that toggles the floating
                    profile menu rendered above. */}
                <button
                  ref={profileTriggerRef}
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  aria-label="Open profile menu"
                  onClick={() => setProfileMenuOpen((current) => !current)}
                  className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white/85 text-zinc-500  transition-colors duration-200 ease-out hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-900"
                >
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
