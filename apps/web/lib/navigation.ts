import {
  BarChart3,
  Blocks,
  Cpu,
  GitBranch,
  LayoutDashboard,
  type LucideIcon,
  Play,
  Radar,
  Search,
  Settings,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Platform",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/actions", label: "Action Explorer", icon: Search },
      { href: "/discovery", label: "Discovery Engine", icon: Radar },
      { href: "/workflows", label: "Workflow Studio", icon: GitBranch },
      { href: "/executions", label: "Executions", icon: Play },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { href: "/compute", label: "Compute", icon: Cpu },
      { href: "/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/integrations", label: "Integrations", icon: Blocks },
    ],
  },
  {
    label: "Developers",
    items: [
      { href: "/playground", label: "API Playground", icon: Terminal },
      { href: "/permissions", label: "Permissions", icon: ShieldCheck },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}
