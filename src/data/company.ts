export const company = {
  name: "FleetService Pro",
  legalName: "FleetService Pro LLC",
  tagline: "Heavy-Duty Truck Repair & Fleet Maintenance",
  phone: "(618) 555-0142",
  email: "info@fleetservicepro.com",
  address: {
    street: "1200 Industrial Drive",
    city: "Granite City",
    state: "Illinois",
    stateAbbr: "IL",
    zip: "62040",
  },
  hours: {
    weekday: "Mon-Fri: 6:00 AM - 6:00 PM",
    saturday: "Sat: 7:00 AM - 2:00 PM",
    sunday: "Sun: Emergency Only",
  },
  social: {
    facebook: "https://facebook.com/fleetservicepro",
    linkedin: "https://linkedin.com/company/fleetservicepro",
    google: "https://g.page/fleetservicepro",
  },
  stats: {
    yearsInBusiness: 25,
    fleetsServed: 500,
    trucksRepaired: 15000,
    certifiedTechnicians: 18,
  },
} as const;
