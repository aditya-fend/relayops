"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function WorkspaceError({
  retry,
}: {
  error: unknown;
  reset: () => void;
  retry: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Workspace error
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground">
          An unexpected error prevented this page from loading. Try again, or
          return to the overview.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button onClick={() => retry()}>Try again</Button>
        <Button
          nativeButton={false}
          render={<Link href="/overview" />}
          variant="outline"
        >
          Return to overview
        </Button>
      </div>
    </div>
  );
}
