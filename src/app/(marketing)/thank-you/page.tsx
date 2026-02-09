import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for contacting FleetService Pro.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="py-24 lg:py-32">
      <Container className="text-center">
        <div className="mx-auto max-w-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h1 className="mt-8 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Thank you for reaching out!
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            We&apos;ve received your inquiry and will contact you within 24
            hours.
          </p>
          <p className="mt-6 text-gray-600">
            For urgent matters, call us directly:
          </p>
          <a
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
            className="mt-2 inline-block text-xl font-semibold text-navy-950 hover:text-amber-600 transition-colors"
          >
            {company.phone}
          </a>
          <div className="mt-10">
            <Button href="/" size="lg">
              Back to Homepage
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
