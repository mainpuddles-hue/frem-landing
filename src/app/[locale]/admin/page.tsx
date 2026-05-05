"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const ADMIN_EMAILS = ["jesse@puddlesoy.com", "hello@frem.events"];

type Stats = {
  attendees: number;
  organizers: number;
  totalSignups: number;
  cityCounts: Record<string, number>;
  organizerTypeCounts: Record<string, number>;
  callsBooked: number;
  todaySignups: number;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);

  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "frem2026";

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
    }
  }

  useEffect(() => {
    if (!authed) return;

    async function fetchStats() {
      setLoading(true);
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
      );

      const [attendeeRes, organizerRes] = await Promise.all([
        supabase.from("attendee_waitlist").select("*"),
        supabase.from("organizer_waitlist").select("*"),
      ]);

      const attendees = attendeeRes.data || [];
      const organizers = organizerRes.data || [];

      const today = new Date().toISOString().split("T")[0];
      const todaySignups =
        attendees.filter((a) => a.created_at?.startsWith(today)).length +
        organizers.filter((o) => o.created_at?.startsWith(today)).length;

      const cityCounts: Record<string, number> = {};
      [...attendees, ...organizers].forEach((row) => {
        const city = row.city || "unknown";
        cityCounts[city] = (cityCounts[city] || 0) + 1;
      });

      const organizerTypeCounts: Record<string, number> = {};
      organizers.forEach((row) => {
        const type = row.organizer_type || "unknown";
        organizerTypeCounts[type] = (organizerTypeCounts[type] || 0) + 1;
      });

      const callsBooked = organizers.filter((o) => o.wants_call).length;

      setStats({
        attendees: attendees.length,
        organizers: organizers.length,
        totalSignups: attendees.length + organizers.length,
        cityCounts,
        organizerTypeCounts,
        callsBooked,
        todaySignups,
      });
      setLoading(false);
    }

    fetchStats();
  }, [authed]);

  if (!authed) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-surface">
        <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4 px-4">
          <h1 className="font-heading text-xl font-bold">Admin</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-surface"
          >
            Login
          </button>
        </form>
      </section>
    );
  }

  if (loading || !stats) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-surface">
        <p className="text-text-muted">Loading...</p>
      </section>
    );
  }

  const goal = 1000;
  const progress = Math.min((stats.totalSignups / goal) * 100, 100);

  return (
    <section className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="font-heading text-2xl font-bold">
          Validation Dashboard
        </h1>

        {/* Progress bar */}
        <div className="mt-8 rounded-lg border border-border p-6">
          <div className="flex items-baseline justify-between">
            <span className="font-heading text-lg font-semibold">
              30-Day Goal
            </span>
            <span className="font-mono text-2xl font-bold">
              {stats.totalSignups}{" "}
              <span className="text-sm text-text-muted">/ {goal}</span>
            </span>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-bg">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-text-muted">
            {progress.toFixed(1)}% of target
          </p>
        </div>

        {/* Key metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          {[
            { label: "Attendees", value: stats.attendees },
            { label: "Organizers", value: stats.organizers },
            { label: "Today", value: stats.todaySignups },
            { label: "Calls Booked", value: stats.callsBooked },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-lg border border-border p-4">
              <p className="text-sm text-text-muted">{label}</p>
              <p className="mt-1 font-mono text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>

        {/* City breakdown */}
        <div className="mt-6 rounded-lg border border-border p-6">
          <h2 className="font-heading text-lg font-semibold">By City</h2>
          <div className="mt-4 space-y-2">
            {Object.entries(stats.cityCounts)
              .sort(([, a], [, b]) => b - a)
              .map(([city, count]) => (
                <div key={city} className="flex items-center justify-between text-sm">
                  <span className="capitalize">{city}</span>
                  <span className="font-mono">{count}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Organizer types */}
        <div className="mt-6 rounded-lg border border-border p-6">
          <h2 className="font-heading text-lg font-semibold">
            Organizer Types
          </h2>
          <div className="mt-4 space-y-2">
            {Object.entries(stats.organizerTypeCounts)
              .sort(([, a], [, b]) => b - a)
              .map(([type, count]) => (
                <div key={type} className="flex items-center justify-between text-sm">
                  <span className="capitalize">{type}</span>
                  <span className="font-mono">{count}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
