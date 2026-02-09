import type { Service } from "@/types/services";

export const services: Service[] = [
  {
    slug: "truck-repair",
    name: "Truck Repair & Diagnostics",
    shortDescription:
      "Complete engine, brake, electrical, and transmission repair for heavy-duty trucks.",
    description:
      "From engine overhauls to brake system repairs, our ASE-certified technicians handle every aspect of heavy-duty truck repair. We use advanced diagnostic equipment to pinpoint issues fast and get your trucks back on the road.",
    icon: "wrench",
    features: [
      "Engine diagnostics and rebuilds",
      "Brake system repair and replacement",
      "Electrical system troubleshooting",
      "Transmission repair and overhaul",
      "Suspension and steering repair",
      "Exhaust and emissions system service",
      "Cooling system repair",
      "DOT inspection preparation",
    ],
    benefits: [
      "ASE-certified technicians with heavy-duty experience",
      "Advanced diagnostic equipment for accurate repairs",
      "Same-day service on most common repairs",
      "12-month / 12,000-mile warranty on parts and labor",
    ],
    metaTitle: "Heavy-Duty Truck Repair & Diagnostics | FleetService Pro",
    metaDescription:
      "Expert heavy-duty truck repair in the St. Louis metro area. Engine, brake, electrical, and transmission service by ASE-certified technicians. Call (618) 555-0142.",
  },
  {
    slug: "fleet-maintenance",
    name: "Fleet Maintenance Programs",
    shortDescription:
      "Preventive maintenance, scheduled service, and inspections to keep your fleet running.",
    description:
      "Reduce downtime and extend vehicle life with our customized fleet maintenance programs. We build preventive maintenance schedules around your fleet's needs, handling everything from oil changes to DOT inspections.",
    icon: "clipboard-check",
    features: [
      "Customized preventive maintenance schedules",
      "Oil and filter service programs",
      "DOT annual inspections",
      "Tire management and rotation",
      "Fluid analysis and monitoring",
      "Brake inspection programs",
      "Fleet condition reporting",
      "Priority scheduling for fleet customers",
    ],
    benefits: [
      "Reduced unplanned downtime by up to 40%",
      "Extended vehicle lifespan through preventive care",
      "Dedicated fleet account manager",
      "Flexible scheduling around your operations",
    ],
    metaTitle: "Fleet Maintenance Programs | FleetService Pro",
    metaDescription:
      "Custom fleet maintenance programs for heavy-duty trucks in the St. Louis area. Preventive maintenance, DOT inspections, and priority scheduling. Call (618) 555-0142.",
  },
  {
    slug: "equipment-upfitting",
    name: "Equipment Upfitting & Customization",
    shortDescription:
      "Body upfitting, lift gates, toolboxes, and custom builds for commercial vehicles.",
    description:
      "Transform your commercial vehicles to meet your exact operational needs. From lift gate installations to full body upfitting, we design and build custom solutions that make your fleet work harder.",
    icon: "truck",
    features: [
      "Lift gate installation and repair",
      "Truck body upfitting",
      "Toolbox and storage installations",
      "Custom flatbed builds",
      "Hydraulic system installation",
      "Lighting and safety equipment",
      "Ladder rack and cargo management",
      "Vehicle wrap preparation",
    ],
    benefits: [
      "Custom designs tailored to your operations",
      "Quality materials and professional installation",
      "Competitive pricing on parts and labor",
      "Project management from concept to completion",
    ],
    metaTitle: "Equipment Upfitting & Customization | FleetService Pro",
    metaDescription:
      "Commercial vehicle upfitting in the St. Louis metro area. Lift gates, toolboxes, custom builds, and more for heavy-duty trucks. Call (618) 555-0142.",
  },
  {
    slug: "mobile-service",
    name: "Mobile / On-Site Service",
    shortDescription:
      "Roadside assistance, on-site maintenance, and emergency repair wherever you are.",
    description:
      "When your truck breaks down, we come to you. Our fully equipped mobile service units provide on-site repairs, emergency roadside assistance, and scheduled maintenance at your location across the greater St. Louis metro area.",
    icon: "map-pin",
    features: [
      "24/7 emergency roadside assistance",
      "On-site preventive maintenance",
      "Mobile diagnostics and repair",
      "Tire service and replacement",
      "Battery and electrical service",
      "Brake adjustments and repairs",
      "Coolant and fluid service",
      "DOT inspections at your facility",
    ],
    benefits: [
      "Service at your location saves towing costs",
      "24/7 emergency response across the metro area",
      "Fully equipped mobile service units",
      "Minimize downtime with on-site repairs",
    ],
    metaTitle: "Mobile Truck Repair & On-Site Service | FleetService Pro",
    metaDescription:
      "Mobile heavy-duty truck repair across the St. Louis metro area. 24/7 roadside assistance and on-site fleet maintenance. Call (618) 555-0142.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
