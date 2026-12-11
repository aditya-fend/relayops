"use client";

import { PanelLeftIcon } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DesktopSidebar({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      id="app-sidebar"
      data-collapsed={collapsed ? "true" : "false"}
      className="group/sidebar sticky top-0 hidden h-dvh w-60 shrink-0 self-start flex-col border-r border-border bg-card transition-[width] duration-150 ease-out motion-reduce:transition-none lg:flex data-[collapsed=true]:w-16"
    >
      <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-4 group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:px-0">
        <Link
          href="/overview"
          className="rounded-sm text-sm font-semibold tracking-tight text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 group-data-[collapsed=true]/sidebar:hidden"
        >
          RELAYOPS
        </Link>
        <button
          type="button"
          aria-controls="app-sidebar"
          aria-label={
            collapsed
              ? "Expand sidebar navigation"
              : "Collapse sidebar navigation"
          }
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
          onClick={() => setCollapsed((value) => !value)}
        >
          <PanelLeftIcon aria-hidden="true" />
        </button>
      </div>
      <nav
        aria-label="Primary"
        className="flex-1 overflow-y-auto p-3 group-data-[collapsed=true]/sidebar:px-2"
      >
        {children}
      </nav>
    </aside>
  );
}
