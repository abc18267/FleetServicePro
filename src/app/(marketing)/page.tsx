import { Container } from "@/components/ui/container";
import { Hero } from "@/components/sections/hero";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { ServiceCards } from "@/components/sections/service-cards";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { LocationGrid } from "@/components/sections/location-grid";
import { CTABanner } from "@/components/sections/cta-banner";
import { LeadForm } from "@/components/forms/lead-form";
import {
  StructuredData,
  localBusinessSchema,
  breadcrumbSchema,
} from "@/components/seo/structured-data";

export default function HomePage() {
  return (
    <>
      <StructuredData data={localBusinessSchema()} />
      <StructuredData
        data={breadcrumbSchema([{ name: "Home", href: "/" }])}
      />
      <Hero />
      <TrustIndicators />
      <ServiceCards />
      <TestimonialsSection />
      <LocationGrid />
      <CTABanner />
      <section id="lead-form" className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Get a Free Quote
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Tell us about your fleet needs and we&apos;ll get back to you
                within 24 hours.
              </p>
            </div>
            <div className="mt-8">
              <LeadForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
