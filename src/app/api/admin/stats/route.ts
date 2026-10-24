import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Total leads
  const { count: total } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true });

  // New leads this week
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const { count: newThisWeek } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .gte("created_at", oneWeekAgo.toISOString());

  // Leads by status
  const { data: allLeads } = await supabase
    .from("leads")
    .select("status, service_needed");

  const byStatus: Record<string, number> = {};
  const byService: Record<string, number> = {};

  if (allLeads) {
    for (const lead of allLeads) {
      byStatus[lead.status] = (byStatus[lead.status] ?? 0) + 1;
      byService[lead.service_needed] =
        (byService[lead.service_needed] ?? 0) + 1;
    }
  }

  return NextResponse.json({
    total: total ?? 0,
    newThisWeek: newThisWeek ?? 0,
    byStatus,
    byService,
  });
}
