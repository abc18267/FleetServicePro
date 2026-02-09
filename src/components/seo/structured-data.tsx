import { company } from "@/data/company";

interface StructuredDataProps {
  data: Record<string, unknown>;
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: company.name,
    legalName: company.legalName,
    description: company.tagline,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fleetservicepro.com",
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.stateAbbr,
      postalCode: company.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 38.7326,
      longitude: -90.1487,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "07:00",
        closes: "14:00",
      },
    ],
    priceRange: "$$",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 38.627,
        longitude: -90.1994,
      },
      geoRadius: "50",
    },
  };
}

export function serviceSchema(service: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "AutoRepair",
      name: company.name,
      telephone: company.phone,
    },
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://fleetservicepro.com"}/services/${service.slug}`,
    areaServed: {
      "@type": "Place",
      name: "Greater St. Louis Metro Area",
    },
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  date: string;
  author: string;
  slug: string;
}) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://fleetservicepro.com";
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
    },
    url: `${siteUrl}/blog/${post.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; href: string }[]
) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://fleetservicepro.com";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.href}`,
    })),
  };
}
