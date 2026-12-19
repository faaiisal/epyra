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
      { label: "Brahmaputra Mart", href: "/#work" },
      { label: "Kadambari Exclusive", href: "/#work" },
      { label: "Technet Cloud", href: "/#work" },
      { label: "Repair Suite", href: "/#work" },
      { label: "All projects", href: "/#work" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "contact@logicunitebd.com", href: "mailto:contact@logicunitebd.com" },
      { label: "Start a project", href: "/#contact" },
      { label: "Book a call", href: "/#contact" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "CardMaker BD", href: "/#products" },
      { label: "EduHub OS", href: "/#products" },
      { label: "All products", href: "/#products" },
    ],
  },
  // {
  //   heading: "Legal",
  //   links: [
  //     { label: "Terms of service", href: "/#legal" },
  //     { label: "Privacy policy", href: "/#legal" },
  //     { label: "Cookie settings", href: "/#legal" },
  //   ],
  // },
];
