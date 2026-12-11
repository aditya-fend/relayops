import {
  LayoutDashboard,
  ScrollText,
  TriangleAlert,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  readonly label: string;
  readonly href: string;
  readonly icon: LucideIcon;
};

/**
 * Primary navigation, in Information Architecture order.
 * Rendered only in Server Components; icon references never cross the
 * Server/Client boundary as props.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Overview", href: "/overview", icon: LayoutDashboard },
  { label: "Shipments", href: "/shipments", icon: Truck },
  { label: "Incidents", href: "/incidents", icon: TriangleAlert },
  { label: "Audit Log", href: "/audit", icon: ScrollText },
];
