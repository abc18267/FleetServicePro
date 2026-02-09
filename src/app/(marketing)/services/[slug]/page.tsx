import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LeadForm } from "@/components/forms/lead-form";
import { services, getServiceBySlug } from "@/data/services";
import { getTestimonialsByService } from "@/data/testimonials";
import {
  StructuredData,
  serviceSchema,
  breadcrumbSchema,
} from "@/components/seo/structured-data";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const testimonials = getTestimonialsByService(slug);

  return (
    <>
      <StructuredData data={serviceSchema(service)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${slug}` },
        ])}
      />
      {/* Hero */}
      <section className="bg-navy-950 py-16 lg:py-24 text-white">
        <Container className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {service.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            {service.description}
          </p>
          <div className="mt-8">
            <Button size="lg" href="#quote">
              Get a Free Quote
            </Button>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold text-navy-900">
            What We Offer
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <svg
                  className="mt-1 h-5 w-5 shrink-0 text-amber-500"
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
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold text-navy-900">
            Why Choose FleetService Pro
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <Card key={benefit} className="text-center">
                <svg
                  className="mx-auto h-8 w-8 text-amber-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="mt-3 font-medium text-navy-900">{benefit}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16 lg:py-24">
          <Container>
            <h2 className="text-center text-3xl font-bold text-navy-900">
              What Our Customers Say
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id}>
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <svg
                        key={i}
                        className="h-5 w-5 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-gray-700">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <p className="mt-3 font-semibold text-navy-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonial.company}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Lead Form */}
      <section id="quote" className="bg-navy-950 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-xl">
            <h2 className="text-center text-3xl font-bold text-white">
              Request a Free Quote
            </h2>
            <p className="mt-2 text-center text-gray-300">
              Tell us about your needs and we&apos;ll get back to you within 24
              hours.
            </p>
            <div className="mt-8 rounded-xl bg-white p-6 shadow-lg">
              <LeadForm preselectedService={slug} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
