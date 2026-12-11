import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/shared/page-header";
import { primaryNavigation } from "@/lib/navigation";
import { getIncidentById } from "@/features/incidents/queries/list-incidents";
import { IncidentDetail } from "@/features/incidents/components/incident-detail";
import { ReturnLink } from "@/features/incidents/components/return-link";

export const instant = false;

const breadcrumbItems = primaryNavigation.map(({ href, label }) => ({
  href,
  label,
}));

const recoveryLinks = [
  { href: "/overview", label: "Go to overview" },
  { href: "/shipments", label: "View shipments" },
  { href: "/incidents", label: "View incidents" },
] as const;

export default async function IncidentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ incidentId: string }>;
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { incidentId } = await params;
  const incident = getIncidentById(incidentId);

  if (!incident) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Incident not found"
          description="This incident does not exist in the current synthetic demo workspace."
        />
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm font-medium text-foreground">What you can do next</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Check the incident link, or continue to one of the main workspace areas.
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
          RELAYOPS uses synthetic fixture data only. Missing records are not created automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={breadcrumbItems} currentLabel={incident.reference} />
      <IncidentDetail incident={incident} />
      <div className="pt-2">
        <ReturnLink searchParams={searchParams} />
      </div>
    </div>
  );
}