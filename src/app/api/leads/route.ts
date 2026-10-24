import { NextResponse, type NextRequest } from "next/server";
import { leadFormSchema } from "@/lib/utils/validation";
import { sanitizeLeadData } from "@/lib/utils/sanitize";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendLeadNotification } from "@/lib/email/send-lead-notification";

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error: "Too many submissions. Please try again later.",
        retryAfter: rateCheck.retryAfter,
      },
      { status: 429 }
    );
  }

  // Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  // Validate
  const result = leadFormSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot check
  if (result.data.honeypot) {
    // Silently reject bots but return success to avoid tipping them off
    return NextResponse.json({ success: true }, { status: 201 });
  }

  // Sanitize
  const sanitized = sanitizeLeadData(result.data);

  // Insert into Supabase
  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database not configured. Please call us at (618) 555-0142." },
      { status: 503 }
    );
  }
  const { error: dbError } = await supabase.from("leads").insert({
    name: sanitized.name,
    email: sanitized.email,
    phone: sanitized.phone,
    company_name: sanitized.company_name,
    service_needed: sanitized.service_needed,
    description: sanitized.description,
    source_page: sanitized.source_page,
    status: "new",
  });

  if (dbError) {
    console.error("Failed to insert lead:", dbError);
    return NextResponse.json(
      { error: "Something went wrong. Please call us at (618) 555-0142." },
      { status: 500 }
    );
  }

  // Fire-and-forget email notification
  sendLeadNotification(sanitized).catch((err) => {
    console.error("Email notification error:", err);
  });

  return NextResponse.json({ success: true }, { status: 201 });
}
