import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/shared/page-header";
import { primaryNavigation } from "@/lib/navigation";
import { getShipmentById } from "@/features/shipments/queries/list-shipments";
import { ShipmentDetail } from "@/features/shipments/components/shipment-detail";
import { ReturnLink } from "@/features/shipments/components/return-link";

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

export default async function ShipmentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ shipmentId: string }>;
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { shipmentId } = await params;
  const shipment = getShipmentById(shipmentId);

  if (!shipment) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Shipment not found"
          description="This shipment does not exist in the current synthetic demo workspace."
        />
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm font-medium text-foreground">What you can do next</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Check the shipment link, or continue to one of the main workspace areas.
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
      <Breadcrumbs items={breadcrumbItems} currentLabel={shipment.reference} />
      <ShipmentDetail shipment={shipment} />
      <div className="pt-2">
        <ReturnLink searchParams={searchParams} />
      </div>
    </div>
  );
}