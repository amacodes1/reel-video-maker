"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Film,
  LayoutDashboard,
  FolderOpen,
  Wand2,
  Mic,
  Video,
  BarChart3,
  CalendarDays,
  Layers,
  Cpu,
  Settings,
  Users,
  CreditCard,
  Palette,
  ShieldCheck,
  Bell,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/dashboard/projects", icon: FolderOpen },
  { label: "AI Script", href: "/dashboard/script", icon: Wand2 },
  { label: "Voiceover", href: "/dashboard/voice", icon: Mic },
  { label: "Editor", href: "/dashboard/editor", icon: Video },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Scheduler", href: "/dashboard/scheduler", icon: CalendarDays },
  { label: "Templates", href: "/dashboard/templates", icon: Layers },
  { label: "Render Queue", href: "/dashboard/render", icon: Cpu },
  { label: "Media", href: "/dashboard/media", icon: Film },
];

const secondary = [
  { label: "Brand Kit", href: "/dashboard/brand", icon: Palette },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { label: "Admin", href: "/dashboard/admin", icon: ShieldCheck },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 shrink-0 flex-col border-r border-border bg-sidebar fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4 border-b border-border">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary shadow-glow-sm grid place-items-center shrink-0">
            <Film className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold tracking-tight text-sm truncate">
            ReelVideoMaker
          </span>
        </div>

        {/* Main nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          ))}

          <div className="my-2 h-px bg-sidebar-border" />

          {secondary.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-border px-2 py-3 space-y-0.5">
          <button className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-colors">
            <Bell className="h-4 w-4 shrink-0" /> Notifications
          </button>
          <Link
            href="/login"
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" /> Log out
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-56 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
