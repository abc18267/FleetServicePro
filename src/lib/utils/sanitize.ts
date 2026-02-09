export function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "");
}

export function sanitizeInput(input: string, maxLength: number = 1000): string {
  return stripHtml(input)
    .replace(/[<>{}]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeLeadData(data: {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  service_needed: string;
  description: string;
  source_page: string;
}) {
  return {
    name: sanitizeInput(data.name, 100),
    email: sanitizeInput(data.email, 254),
    phone: sanitizeInput(data.phone, 20),
    company_name: sanitizeInput(data.company_name, 100),
    service_needed: sanitizeInput(data.service_needed, 50),
    description: sanitizeInput(data.description, 2000),
    source_page: sanitizeInput(data.source_page, 500),
  };
}
