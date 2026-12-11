import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MobileNav } from "@/components/layout/mobile-nav";
import { PrimaryNav } from "@/components/layout/primary-nav";
import { SyntheticDataNotice } from "@/components/shared/synthetic-data-notice";
import { primaryNavigation } from "@/lib/navigation";

const breadcrumbItems = primaryNavigation.map(({ href, label }) => ({
  href,
  label,
}));

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4 lg:px-6">
      <MobileNav>
        <PrimaryNav />
      </MobileNav>
      <Breadcrumbs items={breadcrumbItems} />
      <div className="ml-auto shrink-0">
        <SyntheticDataNotice />
      </div>
    </header>
  );
}
