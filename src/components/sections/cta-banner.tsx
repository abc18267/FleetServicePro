import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export function CTABanner() {
  return (
    <section className="bg-amber-500 py-16">
      <Container className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to keep your fleet on the road?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-amber-50">
          Contact us today for a free quote or call us directly at{" "}
          <a
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
            className="font-semibold underline"
          >
            {company.phone}
          </a>
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            href="#lead-form"
            variant="secondary"
            size="lg"
          >
            Get a Free Quote
          </Button>
          <Button
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10"
          >
            Call {company.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}
