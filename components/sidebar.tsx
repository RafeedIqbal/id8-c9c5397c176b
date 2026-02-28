"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, KanbanSquare, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-card flex-col justify-between hidden md:flex shrink-0 z-10">
      <div>
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 rounded flex items-center justify-center mr-3 text-zinc-50 dark:text-zinc-900 font-bold text-xl shadow-sm">
            K
          </div>
          <h1 className="font-semibold text-lg tracking-tight text-foreground">
            KanbanTeam
          </h1>
        </div>
        <nav className="p-4 space-y-1.5">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-sm",
              pathname === "/"
                ? "bg-zinc-100 dark:bg-zinc-800/80 text-foreground font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            )}
          >
            <KanbanSquare className="w-4 h-4" />
            Board
          </Link>
          <Link
            href="/dashboard"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-sm",
              pathname === "/dashboard"
                ? "bg-zinc-100 dark:bg-zinc-800/80 text-foreground font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            )}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link
            href="#"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-sm text-muted-foreground hover:text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            )}
          >
            <Users className="w-4 h-4" />
            Team
          </Link>
          <Link
            href="#"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-sm text-muted-foreground hover:text-foreground hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            )}
          >
            <Settings className="w-4 h-4" />
            Settings
          </Link>
        </nav>
      </div>
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
          <Avatar src="https://i.pravatar.cc/150?u=u1" fallback="AC" />
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none mb-1 text-foreground">
              Alice Chen
            </span>
            <span className="text-xs text-muted-foreground leading-none">
              Frontend Engineer
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
