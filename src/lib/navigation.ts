export interface NavLink {
  label: string;
  href: string;
}

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Saree stories", href: "/#saree-stories" },
  { label: "About Vasavi", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Saree style stories", href: "/#saree-stories" },
    ],
  },
  {
    title: "Vasavi",
    links: [
      { label: "About us", href: "/about/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];
