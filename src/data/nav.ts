export interface NavLink {
  label: string;
  href: string;
}

/** Primary navigation (targets land as sections/routes are built). */
export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];
