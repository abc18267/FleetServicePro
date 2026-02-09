import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "About FleetService Pro",
  description:
    "Learn about FleetService Pro — over 25 years of heavy-duty truck repair and fleet maintenance serving the greater St. Louis metro area from Granite City, IL.",
};

const whyChooseUs = [
  {
    title: "Certified Technicians",
    description:
      "Our ASE-certified mechanics bring decades of combined experience working on all makes and models of heavy-duty trucks.",
  },
  {
    title: "24/7 Availability",
    description:
      "Breakdowns don't wait for business hours. Our mobile service and emergency repair teams are available around the clock.",
  },
  {
    title: "Competitive Pricing",
    description:
      "Transparent, fair pricing with no hidden fees. We provide detailed estimates before any work begins.",
  },
  {
    title: "Custom Fleet Programs",
    description:
      "Tailored preventive maintenance plans designed to reduce downtime and extend the life of your fleet.",
  },
];

export default function AboutPage() {
  const featuredTestimonials = testimonials.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 py-20 text-white lg:py-28">
        <Container className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            About FleetService Pro
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Proudly serving the greater St. Louis metro area with expert
            heavy-duty truck repair and fleet maintenance since 1999.
          </p>
        </Container>
      </section>

      {/* Company Story */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Our Story
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
              <p>
                For over 25 years, FleetService Pro has been the trusted name in
                heavy-duty truck repair and fleet maintenance across the St. Louis
                metro region. Founded in Granite City, Illinois, our shop started
                as a small, family-run operation with a simple goal: provide
                honest, reliable truck repair that keeps businesses moving.
              </p>
              <p>
                What began as a two-bay garage has grown into a full-service
                facility staffed by {company.stats.certifiedTechnicians}{" "}
                ASE-certified technicians capable of handling everything from
                routine preventive maintenance to complex engine overhauls and
                custom equipment upfitting.
              </p>
              <p>
                Over the years, we earned the trust of fleet managers across
                both sides of the Mississippi by delivering consistent quality,
                transparent pricing, and the kind of responsive service that
                keeps operations on schedule. Today, we serve over{" "}
                {company.stats.fleetsServed} commercial fleets throughout
                Illinois and Missouri, and we are proud to be the partner they
                count on.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-gray-700">
              To keep commercial fleets running safely and efficiently through
              expert repair, proactive maintenance, and a relentless commitment
              to quality. We believe every truck that leaves our shop should be
              road-ready, DOT-compliant, and built to perform.
            </p>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Why Choose Us
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <Card key={item.title}>
                <h3 className="text-xl font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-navy-950 py-16 text-white lg:py-24">
        <Container>
          <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-4xl font-bold text-amber-400">
                {company.stats.yearsInBusiness}+
              </p>
              <p className="mt-2 text-gray-300">Years in Business</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-400">
                {company.stats.fleetsServed}+
              </p>
              <p className="mt-2 text-gray-300">Fleets Served</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-400">
                {company.stats.trucksRepaired.toLocaleString()}+
              </p>
              <p className="mt-2 text-gray-300">Trucks Repaired</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-400">
                {company.stats.certifiedTechnicians}
              </p>
              <p className="mt-2 text-gray-300">Certified Technicians</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            What Our Clients Say
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {featuredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} as="article">
                <div className="flex gap-1 text-amber-500" aria-label={`${testimonial.rating} out of 5 stars`}>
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
                <blockquote className="mt-4 text-gray-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <p className="mt-4 font-semibold text-navy-950">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <Container className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Ready to Work With Us?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
            Get in touch today for a free, no-obligation quote. Our team is
            standing by to help keep your fleet on the road.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg">
              Get a Quote
            </Button>
            <Button
              href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
              variant="outline"
              size="lg"
            >
              Call {company.phone}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
