export interface Testimonial {
  id: string;
  name: string;
  company: string;
  quote: string;
  rating: number;
  service?: string;
  location?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mike Henderson",
    company: "Henderson Logistics",
    quote:
      "FleetService Pro keeps our 30-truck fleet running like clockwork. Their preventive maintenance program cut our unplanned downtime by 35% in the first year.",
    rating: 5,
    service: "fleet-maintenance",
    location: "granite-city-il",
  },
  {
    id: "2",
    name: "Sarah Chen",
    company: "Midwest Express Freight",
    quote:
      "When one of our rigs broke down on I-70, their mobile unit was on-site within 45 minutes. Got us back on the road the same day. That kind of response is rare.",
    rating: 5,
    service: "mobile-service",
    location: "st-louis-mo",
  },
  {
    id: "3",
    name: "Tom Kowalski",
    company: "Kowalski Construction",
    quote:
      "We needed custom flatbed builds for three of our trucks. FleetService Pro handled the whole project on time and under budget. Top-notch craftsmanship.",
    rating: 5,
    service: "equipment-upfitting",
    location: "collinsville-il",
  },
  {
    id: "4",
    name: "James Patterson",
    company: "Gateway Hauling",
    quote:
      "After a major engine issue, their diagnostic team found the root cause in hours instead of days. Saved us thousands compared to our old shop. We moved our entire fleet to FleetService Pro.",
    rating: 5,
    service: "truck-repair",
    location: "st-charles-mo",
  },
  {
    id: "5",
    name: "Linda Morales",
    company: "Metro Waste Solutions",
    quote:
      "Reliable, honest, and fair pricing. They've been maintaining our garbage trucks for three years and we've never had a surprise bill. Highly recommend for any fleet operation.",
    rating: 5,
    service: "fleet-maintenance",
    location: "belleville-il",
  },
  {
    id: "6",
    name: "Dave Robinson",
    company: "Robinson Towing & Recovery",
    quote:
      "FleetService Pro installed lift gates and LED light bars on all our recovery vehicles. Great attention to detail and they stood behind their work 100%.",
    rating: 5,
    service: "equipment-upfitting",
    location: "edwardsville-il",
  },
  {
    id: "7",
    name: "Karen O'Brien",
    company: "O'Brien Distributing",
    quote:
      "Their DOT inspection prep saved us from multiple potential violations. They catch the little things before they become big problems. Worth every penny.",
    rating: 5,
    service: "truck-repair",
    location: "ofallon-il",
  },
  {
    id: "8",
    name: "Robert Kim",
    company: "Central Transport LLC",
    quote:
      "Best mobile service in the metro area. They handle all our on-site maintenance so our drivers spend more time on the road and less time at the shop.",
    rating: 5,
    service: "mobile-service",
    location: "maryland-heights-mo",
  },
];

export function getTestimonialsByService(serviceSlug: string): Testimonial[] {
  return testimonials.filter((t) => t.service === serviceSlug);
}

export function getTestimonialsByLocation(locationSlug: string): Testimonial[] {
  const local = testimonials.filter((t) => t.location === locationSlug);
  if (local.length > 0) return local;
  // Fallback to all testimonials if no local ones exist
  return testimonials.slice(0, 3);
}
