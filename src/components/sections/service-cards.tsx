import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";

const iconMap: Record<string, string> = {
  wrench: "🔧",
  "clipboard-check": "📋",
  truck: "🚛",
  "map-pin": "📍",
};

export function ServiceCards() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Comprehensive heavy-duty truck repair and fleet maintenance
            solutions for your business.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.slug} as="article">
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-2xl">
                  {iconMap[service.icon] ?? "🔧"}
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {service.name}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-amber-600 hover:text-amber-700"
                >
                  Learn more &rarr;
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
