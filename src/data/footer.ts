export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "Team", href: "/#team" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    heading: "Recent work",
    links: [
      { label: "Northwind Analytics", href: "/#work" },
      { label: "Atlas Health", href: "/#work" },
      { label: "Ledgerline", href: "/#work" },
      { label: "Studio Forma", href: "/#work" },
      { label: "All projects", href: "/#work" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "hello@logicunite.studio", href: "mailto:hello@logicunite.studio" },
      { label: "Start a project", href: "/#contact" },
      { label: "Book a call", href: "/#contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of service", href: "/#legal" },
      { label: "Privacy policy", href: "/#legal" },
      { label: "Cookie settings", href: "/#legal" },
    ],
  },
];
