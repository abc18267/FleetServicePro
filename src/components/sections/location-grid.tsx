import Link from "next/link";
import { Container } from "@/components/ui/container";
import { locations } from "@/data/locations";

export function LocationGrid() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Serving the Greater St. Louis Area
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Mobile service and fleet maintenance across 12 cities in Illinois
            and Missouri.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="font-semibold text-navy-900">{loc.city}</p>
              <p className="text-xs text-gray-500">{loc.stateAbbr}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
