"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { leadFormSchema } from "@/lib/utils/validation";
import { services } from "@/data/services";

interface LeadFormProps {
  preselectedService?: string;
  preselectedLocation?: string;
}

const serviceOptions = services.map((s) => ({
  value: s.slug,
  label: s.name,
}));

export function LeadForm({ preselectedService, preselectedLocation }: LeadFormProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name") as string,
      email: form.get("email") as string,
      phone: form.get("phone") as string,
      company_name: form.get("company_name") as string,
      service_needed: form.get("service_needed") as string,
      description: form.get("description") as string,
      source_page: pathname,
      honeypot: form.get("website") as string,
    };

    // Client-side validation
    const result = leadFormSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [key, messages] of Object.entries(result.error.flatten().fieldErrors)) {
        if (messages && messages.length > 0) {
          fieldErrors[key] = messages[0];
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/thank-you");
        return;
      }

      const body = await res.json();
      if (res.status === 429) {
        setServerError(body.error ?? "Too many submissions. Please try again later.");
      } else {
        setServerError(body.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("Network error. Please try again or call us at (618) 555-0142.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot field - hidden from real users */}
      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          placeholder="Your full name"
          required
          error={errors.name}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
          error={errors.email}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Phone"
          name="phone"
          type="tel"
          placeholder="(555) 555-5555"
          required
          error={errors.phone}
        />
        <Input
          label="Company name"
          name="company_name"
          placeholder="Your company"
          error={errors.company_name}
        />
      </div>

      <Select
        label="Service needed"
        name="service_needed"
        options={serviceOptions}
        placeholder="Select a service"
        defaultValue={preselectedService ?? ""}
        required
        error={errors.service_needed}
      />

      <Textarea
        label="Tell us about your needs"
        name="description"
        placeholder="Describe your repair, maintenance, or service needs..."
        error={errors.description}
      />

      {preselectedLocation && (
        <input type="hidden" name="location" value={preselectedLocation} />
      )}

      {serverError && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          {serverError}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Submitting..." : "Get Your Free Quote"}
      </Button>

      <p className="text-center text-xs text-gray-500">
        We respond to all inquiries within 24 hours.
      </p>
    </form>
  );
}
