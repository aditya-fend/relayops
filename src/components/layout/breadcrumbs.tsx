"use client";

import { usePathname } from "next/navigation";

export type BreadcrumbItem = {
  href: string;
  label: string;
};

function matchesPathname(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Renders the current location from the primary navigation configuration.
 * The most specific matching route wins, so a future nested route entry
 * takes precedence over its parent section.
 *
 * When `currentLabel` is provided, it renders a two-level breadcrumb:
 * the matching parent item as a link, and `currentLabel` as the current page.
 */
export function Breadcrumbs({
  items,
  currentLabel,
}: {
  items: readonly BreadcrumbItem[];
  currentLabel?: string;
}) {
  const pathname = usePathname();

  const current = items
    .filter((item) => matchesPathname(pathname, item.href))
    .sort((a, b) => b.href.length - a.href.length)[0];

  if (!current) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-2 text-sm">
        {currentLabel ? (
          <>
            <li className="min-w-0 truncate">
              <a
                href={current.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {current.label}
              </a>
            </li>
            <li className="min-w-0 truncate font-medium text-foreground" aria-current="page">
              <span>{currentLabel}</span>
            </li>
          </>
        ) : (
          <li className="min-w-0 truncate font-medium text-foreground">
            <span aria-current="page">{current.label}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}
