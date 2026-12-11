import { Suspense } from "react";
import { validateIncidentReturnTo } from "@/features/incidents/queries/list-incidents";

/**
 * Small skeleton for the back link while the Suspense boundary resolves.
 * Mirrors the visual weight of the actual link.
 */
function BackLinkSkeleton() {
  return (
    <div aria-hidden="true" className="h-5 w-32 animate-pulse rounded bg-muted" />
  );
}

export function ReturnLink({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<BackLinkSkeleton />}>
      <ReturnLinkInner searchParams={searchParams} />
    </Suspense>
  );
}

async function ReturnLinkInner({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { returnTo } = await searchParams;
  const href = validateIncidentReturnTo(returnTo);

  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
    >
      <span aria-hidden="true">←</span>
      Back to incidents
    </a>
  );
}