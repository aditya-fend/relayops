import Link from "next/link";

type DistributionRow = {
  readonly key: string;
  readonly label: string;
  readonly count: number;
  readonly href: string;
};

type DistributionPanelProps = {
  readonly title: string;
  readonly description: string;
  readonly rows: readonly DistributionRow[];
  readonly total: number;
};

export function DistributionPanel({ title, description, rows, total }: DistributionPanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5" aria-labelledby={`${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-title`}>
      <div className="flex flex-col gap-1">
        <h2 id={`${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-title`} className="text-base font-semibold text-foreground">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <ul className="mt-5 space-y-3">
        {rows.map((row) => {
          const percent = total > 0 ? (row.count / total) * 100 : 0;
          return (
            <li key={row.key}>
              <Link
                href={row.href}
                className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-foreground group-hover:underline underline-offset-4">
                    {row.label}
                  </span>
                  <span className="tabular-nums text-muted-foreground">
                    <span className="font-medium text-foreground">{row.count}</span>
                    <span aria-hidden="true"> / </span>
                    <span className="sr-only"> of </span>
                    {total}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted" aria-hidden="true">
                  <div
                    className="h-2 rounded-full bg-primary/70 transition-[width]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="sr-only">
                  {row.label}: {row.count} of {total}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
