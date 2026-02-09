import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LeadForm } from "@/components/forms/lead-form";
import { getLocationBySlug, locations } from "@/data/locations";
import { services } from "@/data/services";
import { getTestimonialsByLocation } from "@/data/testimonials";

interface LocationPageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return locations.map((location) => ({
    city: location.slug,
  }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { city } = await params;
  const location = getLocationBySlug(city);
  if (!location) return {};

  return {
    title: location.metaTitle,
    description: location.metaDescription,
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { city } = await params;
  const location = getLocationBySlug(city);

  if (!location) {
    notFound();
  }

  const testimonials = getTestimonialsByLocation(location.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 py-16 lg:py-24 text-white">
        <Container>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Heavy-Duty Truck Repair in{" "}
            <span className="text-amber-400">
              {location.city}, {location.state}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-300">
            {location.description}
          </p>
          <div className="mt-8">
            <Button href="#quote" size="lg">
              Get a Free Quote
            </Button>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold text-navy-950">
            Our Services in {location.city}
          </h2>
          <p className="mt-3 max-w-2xl text-gray-600">
            We provide a full range of heavy-duty truck services to keep your
            fleet operating at peak performance.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <Card key={service.slug} as="article">
                <h3 className="text-lg font-semibold text-navy-950">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {service.shortDescription}
                </p>
                <div className="mt-4">
                  <Button
                    href={`/services/${service.slug}`}
                    variant="outline"
                    size="sm"
                  >
                    Learn More
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-16">
        <Container>
          <h2 className="text-3xl font-bold text-navy-950">
            What Our Customers Say
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm text-gray-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-navy-950">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Map placeholder */}
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold text-navy-950">
            Find Us Near {location.city}
          </h2>
          {/* TODO: Replace with Google Maps embed once API key is configured */}
          {/* Expected src: https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q={city}+{state} */}
          <div className="mt-6 flex h-64 items-center justify-center rounded-xl bg-gray-200 text-gray-500 sm:h-80">
            <p className="text-lg">Map loading...</p>
          </div>
        </Container>
      </section>

      {/* Lead form */}
      <section id="quote" className="bg-navy-950 py-16 text-white">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-center text-3xl font-bold">
              Get a Free Quote in {location.city}
            </h2>
            <p className="mt-3 text-center text-gray-300">
              Tell us about your fleet needs and we&apos;ll get back to you
              within 24 hours.
            </p>
            <div className="mt-8 rounded-xl bg-white p-6 text-gray-900 sm:p-8">
              <LeadForm preselectedLocation={location.city} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
