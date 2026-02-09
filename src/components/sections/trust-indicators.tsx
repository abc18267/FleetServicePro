import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

const stats = [
  {
    value: `${company.stats.yearsInBusiness}+`,
    label: "Years Experience",
  },
  {
    value: `${company.stats.fleetsServed}+`,
    label: "Fleets Served",
  },
  {
    value: `${company.stats.trucksRepaired.toLocaleString()}+`,
    label: "Trucks Repaired",
  },
  {
    value: `${company.stats.certifiedTechnicians}`,
    label: "Certified Techs",
  },
];

export function TrustIndicators() {
  return (
    <section className="bg-gray-50 py-12">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-navy-900 lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
