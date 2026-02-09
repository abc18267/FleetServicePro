export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const mainNavLinks: NavLink[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Truck Repair & Diagnostics", href: "/services/truck-repair" },
      { label: "Fleet Maintenance", href: "/services/fleet-maintenance" },
      { label: "Equipment Upfitting", href: "/services/equipment-upfitting" },
      { label: "Mobile / On-Site Service", href: "/services/mobile-service" },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    children: [
      { label: "Granite City, IL", href: "/locations/granite-city-il" },
      { label: "Collinsville, IL", href: "/locations/collinsville-il" },
      { label: "Edwardsville, IL", href: "/locations/edwardsville-il" },
      { label: "Belleville, IL", href: "/locations/belleville-il" },
      { label: "O'Fallon, IL", href: "/locations/ofallon-il" },
      { label: "St. Louis, MO", href: "/locations/st-louis-mo" },
      { label: "St. Charles, MO", href: "/locations/st-charles-mo" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const footerServiceLinks: NavLink[] = [
  { label: "Truck Repair & Diagnostics", href: "/services/truck-repair" },
  { label: "Fleet Maintenance", href: "/services/fleet-maintenance" },
  { label: "Equipment Upfitting", href: "/services/equipment-upfitting" },
  { label: "Mobile / On-Site Service", href: "/services/mobile-service" },
];

export const footerLocationLinks: NavLink[] = [
  { label: "Granite City, IL", href: "/locations/granite-city-il" },
  { label: "Collinsville, IL", href: "/locations/collinsville-il" },
  { label: "Edwardsville, IL", href: "/locations/edwardsville-il" },
  { label: "Belleville, IL", href: "/locations/belleville-il" },
  { label: "St. Louis, MO", href: "/locations/st-louis-mo" },
  { label: "St. Charles, MO", href: "/locations/st-charles-mo" },
];
