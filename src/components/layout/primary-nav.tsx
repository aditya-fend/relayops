import { NavLink } from "@/components/layout/nav-link";
import { primaryNavigation } from "@/lib/navigation";

/**
 * Server-rendered navigation rows shared by the desktop sidebar and the
 * mobile drawer. The `nav aria-label="Primary"` landmark belongs to each
 * consumer. Icons are rendered here so `navigation.ts` never reaches the
 * client bundle.
 */
export function PrimaryNav() {
  return (
    <ul className="flex flex-col gap-1">
      {primaryNavigation.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <NavLink
            href={href}
            className="group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:gap-0 group-data-[collapsed=true]/sidebar:px-0"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="group-data-[collapsed=true]/sidebar:sr-only">
              {label}
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
