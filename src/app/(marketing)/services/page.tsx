import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services | FleetService Pro",
  description:
    "Heavy-duty truck repair, fleet maintenance, equipment upfitting, and mobile service in the St. Louis metro area. ASE-certified technicians ready to keep your fleet running.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <Container className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            From emergency roadside repairs to full fleet maintenance programs,
            FleetService Pro delivers comprehensive heavy-duty truck services
            across the greater St. Louis metro area.
          </p>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Card key={service.slug} as="article" className="flex flex-col">
                <CardHeader>
                  <h2 className="text-2xl font-bold text-navy-900">
                    {service.name}
                  </h2>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-4 text-gray-600">{service.description}</p>
                  <ul className="mb-6 space-y-2">
                    {service.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Button href={`/services/${service.slug}`}>
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
