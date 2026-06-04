/**
 * Navigatie-structuur — afgeleid van de bron-HTML (index.html header + mobile menu).
 * De oude `.html`-links zijn omgezet naar App Router-routes.
 */

export type Audience = "particulier" | "zakelijk";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  accent: Audience;
  /** Dropdown-items op desktop. */
  items: NavLink[];
  /** Afsluitende "alle diensten"-link onder de divider (desktop). */
  allLink: NavLink;
  /** Sub-items in het mobiele menu (iets korter dan desktop). */
  mobileItems: NavLink[];
}

export const navGroups: NavGroup[] = [
  {
    label: "Particulier",
    href: "/particulier",
    accent: "particulier",
    items: [
      { label: "Aanbouw", href: "/diensten/aanbouw" },
      { label: "Dakopbouw", href: "/particulier" },
      { label: "Dakkapel", href: "/particulier" },
      { label: "Renovatie", href: "/particulier" },
      { label: "Nieuwbouw", href: "/particulier" },
      { label: "Kelderbouw", href: "/particulier" },
      { label: "Technische installaties", href: "/particulier" },
    ],
    allLink: { label: "Alle particuliere diensten", href: "/particulier" },
    mobileItems: [
      { label: "Aanbouw", href: "/diensten/aanbouw" },
      { label: "Dakopbouw", href: "/particulier" },
      { label: "Dakkapel", href: "/particulier" },
      { label: "Renovatie", href: "/particulier" },
      { label: "Nieuwbouw", href: "/particulier" },
      { label: "Kelderbouw", href: "/particulier" },
    ],
  },
  {
    label: "Zakelijk",
    href: "/zakelijk",
    accent: "zakelijk",
    items: [
      { label: "Transformatie", href: "/diensten/transformatie" },
      { label: "Splitsing", href: "/zakelijk" },
      { label: "Commercieel & retail", href: "/zakelijk" },
      { label: "Vastgoedonderhoud (MJOP)", href: "/zakelijk" },
      { label: "Mutatieonderhoud", href: "/zakelijk" },
      { label: "Calamiteiten", href: "/zakelijk" },
    ],
    allLink: { label: "Alle zakelijke diensten", href: "/zakelijk" },
    mobileItems: [
      { label: "Transformatie", href: "/diensten/transformatie" },
      { label: "Splitsing", href: "/zakelijk" },
      { label: "Commercieel & retail", href: "/zakelijk" },
      { label: "Vastgoedonderhoud", href: "/zakelijk" },
      { label: "Mutatieonderhoud", href: "/zakelijk" },
      { label: "Calamiteiten", href: "/zakelijk" },
    ],
  },
];

/** Losse hoofd-links (zonder dropdown) — na de twee audience-groepen. */
export const navLinks: NavLink[] = [
  { label: "Projecten", href: "/projecten" },
  { label: "Kennisbank", href: "/kennisbank" },
  { label: "Over Miza", href: "/over-miza" },
];

/** Footer-kolommen — bron: index.html footer. */
export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Particulier",
    links: [
      { label: "Aanbouw", href: "/diensten/aanbouw" },
      { label: "Dakopbouw", href: "/particulier" },
      { label: "Dakkapel", href: "/particulier" },
      { label: "Renovatie", href: "/particulier" },
      { label: "Nieuwbouw", href: "/particulier" },
      { label: "Kelderbouw", href: "/particulier" },
    ],
  },
  {
    heading: "Zakelijk",
    links: [
      { label: "Transformatie", href: "/diensten/transformatie" },
      { label: "Splitsing", href: "/zakelijk" },
      { label: "Vastgoedonderhoud", href: "/zakelijk" },
      { label: "Mutatieonderhoud", href: "/zakelijk" },
      { label: "Calamiteiten", href: "/zakelijk" },
    ],
  },
  {
    heading: "Bedrijf",
    links: [
      { label: "Over Miza", href: "/over-miza" },
      { label: "Projecten", href: "/projecten" },
      { label: "Kennisbank", href: "/kennisbank" },
      { label: "Werkwijze", href: "/over-miza" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
