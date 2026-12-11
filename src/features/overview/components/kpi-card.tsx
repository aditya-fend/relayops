import Link from "next/link";

import { cn } from "@/lib/utils";

type KpiCardProps = {
  readonly label: string;
  readonly value: number;
  readonly description: string;
  readonly href?: string;
  readonly linkLabel?: string;
  readonly note?: string;
};

export function KpiCard({ label, value, description, href, linkLabel, note }: KpiCardProps) {
  const content = (
    <>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
        {value}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {href && linkLabel ? (
        <span className="mt-4 inline-flex text-sm font-medium text-primary underline-offset-4 group-hover:underline">
          {linkLabel}
        </span>
      ) : null}
      {!href && note ? (
        <p className="mt-4 text-xs text-muted-foreground">{note}</p>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "group rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/30",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        )}
      >
        {content}
      </Link>
    );
  }

  return <div className="rounded-xl border border-border bg-card p-5">{content}</div>;
}
