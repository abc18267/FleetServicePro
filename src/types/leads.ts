export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "archived";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  service_needed: string;
  description: string;
  source_page: string;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  service_needed: string;
  description: string;
  source_page: string;
  honeypot?: string;
}
