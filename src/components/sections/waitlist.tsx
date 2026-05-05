"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { submitAttendeeWaitlist, submitOrganizerWaitlist } from "@/app/actions";
import { CheckCircle, Loader2 } from "lucide-react";

type Tab = "attendee" | "organizer";

const CITY_KEYS = [
  "helsinki",
  "tampere",
  "turku",
  "oulu",
  "stockholm",
  "copenhagen",
  "oslo",
  "other",
] as const;

const ORGANIZER_TYPE_KEYS = [
  "bar",
  "restaurant",
  "cafe",
  "course",
  "community",
  "individual",
  "other",
] as const;

const EVENTS_PER_MONTH_KEYS = ["1-2", "3-5", "6-10", "11+"] as const;

const CATEGORY_KEYS = [
  "liveMusic",
  "djNights",
  "comedy",
  "courses",
  "restaurant",
  "culture",
  "community",
] as const;

export function WaitlistSection() {
  const t = useTranslations("waitlist");
  const [tab, setTab] = useState<Tab>("attendee");
  const [status, setStatus] = useState<"idle" | "success" | "error" | "duplicate">("idle");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const action = tab === "attendee" ? submitAttendeeWaitlist : submitOrganizerWaitlist;
      const result = await action(formData);

      if (result.success) {
        setStatus("success");
      } else if (result.error === "duplicate") {
        setStatus("duplicate");
      } else {
        setStatus("error");
      }
    });
  }

  if (status === "success") {
    return (
      <section id="waitlist" className="border-t border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
          <CheckCircle size={48} className="mx-auto mb-4 text-frem-emerald" />
          <p className="text-lg font-medium">{t("success")}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        {/* Tabs */}
        <div className="mt-8 flex rounded-lg border border-border">
          <button
            className={`flex-1 rounded-l-lg px-4 py-3 text-sm font-medium transition-colors ${
              tab === "attendee"
                ? "bg-accent text-surface"
                : "bg-surface text-text-muted hover:bg-bg"
            }`}
            onClick={() => { setTab("attendee"); setStatus("idle"); }}
          >
            {t("tabs.attendee")}
          </button>
          <button
            className={`flex-1 rounded-r-lg px-4 py-3 text-sm font-medium transition-colors ${
              tab === "organizer"
                ? "bg-accent text-surface"
                : "bg-surface text-text-muted hover:bg-bg"
            }`}
            onClick={() => { setTab("organizer"); setStatus("idle"); }}
          >
            {t("tabs.organizer")}
          </button>
        </div>

        {status === "error" && (
          <p className="mt-4 text-center text-sm text-red-600">{t("error")}</p>
        )}
        {status === "duplicate" && (
          <p className="mt-4 text-center text-sm text-amber-600">{t("duplicate")}</p>
        )}

        {/* Attendee form */}
        {tab === "attendee" && (
          <form action={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="attendee-email" className="block text-sm font-medium">
                {t("fields.email")} *
              </label>
              <input
                id="attendee-email"
                name="email"
                type="email"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                placeholder="nimi@esimerkki.fi"
              />
            </div>

            <div>
              <label htmlFor="attendee-city" className="block text-sm font-medium">
                {t("fields.city")} *
              </label>
              <select
                id="attendee-city"
                name="city"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value="">—</option>
                {CITY_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`cities.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="block text-sm font-medium">
                {t("fields.categories")}
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {CATEGORY_KEYS.map((key) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-surface"
                  >
                    <input
                      type="checkbox"
                      name="categories"
                      value={key}
                      className="sr-only"
                    />
                    {t(`categories.${key}`)}
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-surface transition-colors hover:bg-accent-hover disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {t("submitting")}
                </>
              ) : (
                t("submit")
              )}
            </button>
          </form>
        )}

        {/* Organizer form */}
        {tab === "organizer" && (
          <form action={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="org-email" className="block text-sm font-medium">
                {t("fields.email")} *
              </label>
              <input
                id="org-email"
                name="email"
                type="email"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                placeholder="nimi@yritys.fi"
              />
            </div>

            <div>
              <label htmlFor="org-type" className="block text-sm font-medium">
                {t("fields.organizerType")} *
              </label>
              <select
                id="org-type"
                name="organizer_type"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value="">—</option>
                {ORGANIZER_TYPE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`organizerTypes.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="org-events" className="block text-sm font-medium">
                {t("fields.eventsPerMonth")} *
              </label>
              <select
                id="org-events"
                name="events_per_month"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value="">—</option>
                {EVENTS_PER_MONTH_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`eventsPerMonth.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="org-city" className="block text-sm font-medium">
                {t("fields.city")} *
              </label>
              <select
                id="org-city"
                name="city"
                required
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <option value="">—</option>
                {CITY_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`cities.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="org-name" className="block text-sm font-medium text-text-muted">
                {t("fields.organizationName")}
              </label>
              <input
                id="org-name"
                name="organization_name"
                type="text"
                className="mt-1 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>

            <label className="flex items-start gap-3 rounded-lg border border-border p-4">
              <input
                type="checkbox"
                name="wants_call"
                className="mt-0.5 h-4 w-4 rounded border-border accent-accent"
              />
              <span className="text-sm">{t("fields.wantsCall")}</span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-surface transition-colors hover:bg-accent-hover disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {t("submitting")}
                </>
              ) : (
                t("submit")
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
