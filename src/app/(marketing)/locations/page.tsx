import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Service Areas | FleetService Pro",
  description:
    "FleetService Pro serves businesses across the greater St. Louis metro area with heavy-duty truck repair, fleet maintenance, and mobile service in 12 cities across Illinois and Missouri.",
};

export default function LocationsPage() {
  const illinoisLocations = locations.filter((l) => l.state === "Illinois");
  const missouriLocations = locations.filter((l) => l.state === "Missouri");

  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <Container>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Service Areas
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            FleetService Pro serves businesses across the greater St. Louis
            metro area with expert heavy-duty truck repair, fleet maintenance,
            and 24/7 mobile service.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-navy-950">Illinois</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {illinoisLocations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="block"
              >
                <Card as="article" className="h-full">
                  <h3 className="text-lg font-semibold text-navy-950">
                    {location.city}, {location.stateAbbr}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {location.region}
                  </p>
                  <p className="mt-3 text-sm text-gray-600">
                    {location.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-navy-950">Missouri</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {missouriLocations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="block"
              >
                <Card as="article" className="h-full">
                  <h3 className="text-lg font-semibold text-navy-950">
                    {location.city}, {location.stateAbbr}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {location.region}
                  </p>
                  <p className="mt-3 text-sm text-gray-600">
                    {location.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
