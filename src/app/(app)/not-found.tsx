import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";

const recoveryLinks = [
  { href: "/overview", label: "Go to overview" },
  { href: "/shipments", label: "View shipments" },
  { href: "/incidents", label: "View incidents" },
] as const;

export default function AppNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-6">
      <PageHeader
        title="Page not found"
        description="The page or record you requested does not exist in this demo workspace."
      />

      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-sm font-medium text-foreground">What you can do next</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Check the URL, or use one of the main workspace areas below to continue.
        </p>

        <nav aria-label="Recovery navigation" className="mt-5">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {recoveryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="text-sm text-muted-foreground">
        RELAYOPS is a synthetic demo. Missing records are not created automatically.
      </p>
    </div>
  );
}
