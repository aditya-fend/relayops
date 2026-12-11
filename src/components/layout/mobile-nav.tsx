"use client";

import { MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function MobileNav({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Remounting per route resets the drawer's open state, so navigating back
  // to a previously opened route never reopens it.
  return (
    <MobileNavDrawer key={pathname}>{children}</MobileNavDrawer>
  );
}

function MobileNavDrawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  // The drawer is only meaningful below the `lg` breakpoint. If the viewport
  // grows into the desktop range while it is open, Base UI would otherwise
  // keep it mounted on top of the sidebar, exposing two Primary landmarks.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktop.addEventListener("change", handleDesktopChange);
    return () => desktop.removeEventListener("change", handleDesktopChange);
  }, []);

  // The (app) layout persists across navigation. Closing on link activation
  // also covers links to the current route, where the pathname never changes.
  function handleNavigationClick(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest("a")) return;
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        type="button"
        aria-label="Open navigation"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "lg:hidden",
        )}
      >
        <MenuIcon aria-hidden="true" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader className="h-14 flex-row items-center gap-0 border-b border-border px-4 py-0">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            RELAYOPS
          </span>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
        </SheetHeader>
        <nav
          aria-label="Primary"
          className="flex-1 overflow-y-auto p-3"
          onClick={handleNavigationClick}
        >
          {children}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
