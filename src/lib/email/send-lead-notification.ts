import { Resend } from "resend";

interface LeadNotificationData {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  service_needed: string;
  description: string;
  source_page: string;
}

export async function sendLeadNotification(data: LeadNotificationData) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFICATION_EMAIL;

  if (!apiKey || !to) {
    console.warn(
      "Email notification skipped: RESEND_API_KEY or NOTIFICATION_EMAIL not configured"
    );
    return;
  }

  const resend = new Resend(apiKey);

  const serviceLabels: Record<string, string> = {
    "truck-repair": "Truck Repair & Diagnostics",
    "fleet-maintenance": "Fleet Maintenance",
    "equipment-upfitting": "Equipment Upfitting",
    "mobile-service": "Mobile / On-Site Service",
  };

  try {
    await resend.emails.send({
      from: "FleetService Pro <leads@fleetservicepro.com>",
      to: [to],
      subject: `New Lead: ${data.name} - ${serviceLabels[data.service_needed] ?? data.service_needed}`,
      html: `
        <h2>New Lead Submission</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Phone</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Company</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.company_name || "N/A"}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Service</td><td style="padding:8px;border-bottom:1px solid #eee;">${serviceLabels[data.service_needed] ?? data.service_needed}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Source Page</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.source_page || "Direct"}</td></tr>
        </table>
        ${data.description ? `<h3>Description</h3><p>${data.description}</p>` : ""}
        <p style="margin-top:24px;color:#666;font-size:12px;">This lead was submitted via the FleetService Pro website.</p>
      `,
    });
  } catch (error) {
    console.error("Failed to send lead notification email:", error);
  }
}
