import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1 items-center justify-center">
        <Container className="text-center py-20">
          <p className="text-6xl font-bold text-navy-900">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
            Page not found
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It
            may have been moved or no longer exists.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="/" size="lg">
              Back to homepage
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View our services
            </Button>
          </div>
          <div className="mt-8 space-y-2 text-sm text-gray-500">
            <p>Looking for something specific?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/services" className="text-navy-600 hover:underline">
                Services
              </Link>
              <Link href="/locations" className="text-navy-600 hover:underline">
                Locations
              </Link>
              <Link href="/blog" className="text-navy-600 hover:underline">
                Blog
              </Link>
              <Link href="/about" className="text-navy-600 hover:underline">
                About
              </Link>
            </div>
            <p className="mt-4">
              Or call us at{" "}
              <a
                href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
                className="font-semibold text-navy-900"
              >
                {company.phone}
              </a>
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
