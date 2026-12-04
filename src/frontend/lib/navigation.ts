export interface NavLink {
  href: string;
  label: string;
}

export const primaryNavigation: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// These routes correspond to planned pages (BW-WEB-009 through BW-WEB-013).
// Links are forward-references; target pages will be implemented in subsequent issues.
