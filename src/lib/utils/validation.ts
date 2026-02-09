import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number is too long"),
  company_name: z.string().max(100, "Company name must be under 100 characters").default(""),
  service_needed: z.enum(
    ["truck-repair", "fleet-maintenance", "equipment-upfitting", "mobile-service"],
    { error: "Please select a service" }
  ),
  description: z.string().max(2000, "Description must be under 2000 characters").default(""),
  source_page: z.string().max(500).default(""),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;
