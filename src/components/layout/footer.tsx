import Link from "next/link";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { footerServiceLinks, footerLocationLinks } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-gray-300">
      <Container className="py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold text-white">
                FleetService<span className="text-amber-400"> Pro</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              {company.tagline}. Serving the greater St. Louis metro area with
              25+ years of experience.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p>{company.address.street}</p>
              <p>
                {company.address.city}, {company.address.stateAbbr}{" "}
                {company.address.zip}
              </p>
              <a
                href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
                className="block font-semibold text-amber-400 hover:text-amber-300"
              >
                {company.phone}
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service areas
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLocationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{company.hours.weekday}</li>
              <li>{company.hours.saturday}</li>
              <li>{company.hours.sunday}</li>
            </ul>
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/about" className="text-sm hover:text-white transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-sm hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {currentYear} {company.legalName}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
