"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { StatsCards } from "@/components/admin/stats-cards";
import { LeadTable } from "@/components/admin/lead-table";
import type { Lead } from "@/types/leads";

interface Stats {
  total: number;
  newThisWeek: number;
  byStatus: Record<string, number>;
  byService: Record<string, number>;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [statsRes, leadsRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/leads?limit=10"),
      ]);

      if (statsRes.status === 401 || leadsRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      const statsData = await statsRes.json();
      const leadsData = await leadsRes.json();

      setStats(statsData);
      setRecentLeads(leadsData.leads ?? []);
      setLoading(false);
    }

    fetchData();
  }, [router]);

  async function handleLogout() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold text-gray-900">
            FleetService Pro Admin
          </h1>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/leads"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              All Leads
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {stats && (
          <StatsCards
            total={stats.total}
            newThisWeek={stats.newThisWeek}
            byStatus={stats.byStatus}
          />
        )}

        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Leads
            </h2>
            <Link
              href="/admin/leads"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              View All
            </Link>
          </div>
          <LeadTable leads={recentLeads} />
        </div>
      </main>
    </div>
  );
}
