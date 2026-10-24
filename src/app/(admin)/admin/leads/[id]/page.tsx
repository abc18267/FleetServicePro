"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { LeadStatusBadge } from "@/components/admin/lead-status-badge";
import type { Lead, LeadStatus } from "@/types/leads";

const STATUSES: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "converted", label: "Converted" },
  { value: "archived", label: "Archived" },
];

export default function LeadDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function fetchLead() {
      const res = await fetch(`/api/admin/leads/${params.id}`);

      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (!res.ok) {
        setLoading(false);
        return;
      }

      const data = await res.json();
      setLead(data);
      setLoading(false);
    }

    fetchLead();
  }, [params.id, router]);

  async function handleStatusChange(newStatus: LeadStatus) {
    if (!lead || updating) return;
    setUpdating(true);

    const res = await fetch(`/api/admin/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    if (res.ok) {
      const updated = await res.json();
      setLead(updated);
    }

    setUpdating(false);
  }

  async function handleLogout() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading lead...</p>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-gray-500">Lead not found.</p>
        <Link
          href="/admin/leads"
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Back to Leads
        </Link>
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
              href="/admin"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Dashboard
            </Link>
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

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/admin/leads"
          className="mb-6 inline-block text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          &larr; Back to Leads
        </Link>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{lead.name}</h2>
              <p className="mt-1 text-sm text-gray-500">
                Submitted on{" "}
                {new Date(lead.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <LeadStatusBadge status={lead.status} />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="mt-1 text-gray-900">
                <a
                  href={`mailto:${lead.email}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {lead.email}
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Phone</p>
              <p className="mt-1 text-gray-900">
                <a
                  href={`tel:${lead.phone}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {lead.phone}
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Company</p>
              <p className="mt-1 text-gray-900">
                {lead.company_name || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                Service Needed
              </p>
              <p className="mt-1 text-gray-900">{lead.service_needed}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Source Page</p>
              <p className="mt-1 text-gray-900">{lead.source_page}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Last Updated</p>
              <p className="mt-1 text-gray-900">
                {new Date(lead.updated_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>

          {lead.description && (
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-500">Description</p>
              <p className="mt-1 whitespace-pre-wrap text-gray-900">
                {lead.description}
              </p>
            </div>
          )}

          <div className="mt-8 border-t border-gray-200 pt-6">
            <label
              htmlFor="status-select"
              className="block text-sm font-medium text-gray-700"
            >
              Update Status
            </label>
            <div className="mt-2 flex items-center gap-3">
              <select
                id="status-select"
                value={lead.status}
                onChange={(e) =>
                  handleStatusChange(e.target.value as LeadStatus)
                }
                disabled={updating}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              {updating && (
                <span className="text-sm text-gray-500">Updating...</span>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
