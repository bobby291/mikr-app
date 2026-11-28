
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  Mail,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { getAdminSession } from "@/lib/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";
import AdminLogoutButton from "@/components/admin/admin-logout-button";

export const metadata: Metadata = {
  title: "Admin Dashboard | Blockchain Vault",
  description: "Private Blockchain Vault administration dashboard.",
  robots: {
    index: false,
    follow: false,
  },
};

export const instant = false;

type Submission = {
  id: string;
  reference_id: string;
  provider_id: string;
  provider_name: string;
  category: string;
  email: string;
  note: string | null;
  status: string;
  created_at: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default async function AdminDashboardPage() {
  // Verify the custom environment-based administrator session.
  const isAdmin = await getAdminSession();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  // Create the server-only Supabase client.
  // This uses the Supabase secret key after admin authorization.
  const supabase = createAdminClient();

  // Fetch submissions only after administrator authorization.
  const [
    {
      data: submissionsData,
      error: submissionsError,
      count: totalCount,
    },
    { count: newCount },
  ] = await Promise.all([
    supabase
      .from("connection_submissions")
      .select(
        "id, reference_id, provider_id, provider_name, category, email, note, status, created_at",
        { count: "exact" }
      )
      .order("created_at", { ascending: false })
      .limit(100),

    supabase
      .from("connection_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  const submissions = (submissionsData || []) as Submission[];

  const providerCounts = submissions.reduce<Record<string, number>>(
    (counts, submission) => {
      counts[submission.provider_name] =
        (counts[submission.provider_name] || 0) + 1;

      return counts;
    },
    {}
  );

  const topProviders = Object.entries(providerCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <main className="min-h-screen bg-[#08111f] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#08111f]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h1 className="font-bold tracking-tight">
                Blockchain Vault
              </h1>
              <p className="text-xs text-slate-500">
                Administration Portal
              </p>
            </div>
          </div>

          <AdminLogoutButton />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Private administration
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Connection Submissions
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Review provider connection requests submitted to Blockchain Vault.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Administrator authenticated
          </div>
        </div>

        {/* Dashboard statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#101e32] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Total submissions
              </p>
              <Database className="text-blue-400" size={20} />
            </div>

            <p className="mt-4 text-3xl font-bold tabular-nums">
              {totalCount ?? 0}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              All recorded connection requests
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101e32] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                New submissions
              </p>
              <Activity className="text-amber-400" size={20} />
            </div>

            <p className="mt-4 text-3xl font-bold tabular-nums">
              {newCount ?? 0}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Requests with new status
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101e32] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Providers represented
              </p>
              <Wallet className="text-emerald-400" size={20} />
            </div>

            <p className="mt-4 text-3xl font-bold tabular-nums">
              {Object.keys(providerCounts).length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Across the latest 100 submissions
            </p>
          </div>
        </div>

        {/* Recent submissions and provider analytics */}
        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_300px]">
          <section className="rounded-2xl border border-white/10 bg-[#101e32] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <FileText size={19} className="text-blue-400" />
              <h3 className="font-semibold">Recent submissions</h3>
            </div>

            {submissionsError ? (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                Unable to retrieve submissions. Please refresh the page.
              </div>
            ) : submissions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
                <Database
                  size={30}
                  className="mx-auto mb-3 text-slate-600"
                />

                <p className="font-medium text-slate-300">
                  No submissions yet
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  New connection requests will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                      <th className="pb-4 pr-4 font-medium">
                        Provider
                      </th>

                      <th className="pb-4 pr-4 font-medium">
                        Email
                      </th>

                      <th className="pb-4 pr-4 font-medium">
                        Note
                      </th>

                      <th className="pb-4 pr-4 font-medium">
                        Status
                      </th>

                      <th className="pb-4 font-medium">
                        Submitted
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {submissions.map((submission) => (
                      <tr
                        key={submission.id}
                        className="border-b border-white/5 align-top transition hover:bg-white/[0.02]"
                      >
                        <td className="py-5 pr-4">
                          <p className="font-semibold text-white">
                            {submission.provider_name}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {submission.category}
                          </p>
                        </td>

                        <td className="py-5 pr-4">
                          <a
                            href={`mailto:${submission.email}`}
                            className="inline-flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
                          >
                            <Mail size={14} />
                            {submission.email}
                          </a>
                        </td>

                        <td className="max-w-xs py-5 pr-4">
                          <p className="whitespace-pre-wrap break-words text-slate-400">
                            {submission.note || "No note provided"}
                          </p>
                        </td>

                        <td className="py-5 pr-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                            <CheckCircle2 size={12} />
                            {submission.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap py-5 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={13} />
                            {formatDate(submission.created_at)}
                          </span>

                          <p className="mt-2 font-mono text-[10px] text-slate-600">
                            {submission.reference_id}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="mt-4 text-xs text-slate-500">
                  Showing the latest {submissions.length} submissions.
                  Maximum 100 records per view.
                </p>
              </div>
            )}
          </section>

          {/* Provider analytics */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-[#101e32] p-5">
              <div className="mb-5 flex items-center gap-2">
                <ArrowUpRight size={18} className="text-blue-400" />
                <h3 className="font-semibold">Top providers</h3>
              </div>

              {topProviders.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Provider statistics will appear here.
                </p>
              ) : (
                <div className="space-y-4">
                  {topProviders.map(([name, count]) => (
                    <div key={name}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                        <span className="truncate text-slate-300">
                          {name}
                        </span>

                        <span className="font-mono text-slate-400">
                          {count}
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-blue-500"
                          style={{
                            width: `${
                              submissions.length > 0
                                ? (count / submissions.length) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-5 text-xs text-slate-500">
                Based on the latest 100 submissions.
              </p>
            </section>

            {/* Administrator security */}
            <section className="rounded-2xl border border-blue-400/15 bg-blue-500/5 p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-400" />
                <h3 className="font-semibold">Admin access</h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                You are viewing connection records with read-only access.
                Submission details cannot be edited or deleted here.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                <Clock3 size={14} />
                Protected administrator session
              </div>
            </section>
          </aside>
        </div>

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-slate-600">
          Blockchain Vault Administration · Private access only
        </footer>
      </div>
    </main>
  );
}
