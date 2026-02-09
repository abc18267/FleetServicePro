import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export function Hero() {
  return (
    <section className="bg-navy-950 py-20 text-white lg:py-32">
      <Container className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Heavy-Duty Truck Repair
          <br />
          <span className="text-amber-400">Your Fleet Depends On</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          {company.stats.yearsInBusiness}+ years of expert truck repair and fleet
          maintenance in the greater St. Louis metro area. ASE-certified
          technicians. 24/7 mobile service.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="#lead-form" size="lg">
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
