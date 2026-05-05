import { useTranslations } from "next-intl";
import {
  Clock,
  Link2Off,
  Users,
  HelpCircle,
  Eye,
  UserCircle,
  Bell,
  CalendarPlus,
  Ticket,
  Gauge,
  QrCode,
  BarChart3,
  UserPlus,
  Mail,
  ArrowRight,
  Check,
  X,
  Minus,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Järjestäjille",
  description:
    "Kapasiteetti, lipunmyynti, RSVP-vahvistukset ja persistent event-listings — yhdessä paikassa.",
};

const PROBLEM_DATA = [
  { key: "stories", icon: Clock },
  { key: "stripe", icon: Link2Off },
  { key: "capacity", icon: Users },
  { key: "rsvp", icon: HelpCircle },
  { key: "discovery", icon: Eye },
] as const;

const FEATURE_ICONS = [
  UserCircle,
  Bell,
  CalendarPlus,
  Ticket,
  Gauge,
  QrCode,
  BarChart3,
  UserPlus,
  Mail,
] as const;

const FEATURE_KEYS = [
  "profile",
  "fans",
  "create",
  "tickets",
  "capacity",
  "checkin",
  "analytics",
  "cohost",
  "export",
] as const;

const COMPARISON_ROWS = [
  { key: "reachFans", ig: "yes", frem: "yes" },
  { key: "visualMarketing", ig: "strong", frem: "partial" },
  { key: "brandBuilding", ig: "strong", frem: "partial" },
  { key: "stories", ig: "yes", frem: "no" },
  { key: "capacity", ig: "no", frem: "yes" },
  { key: "nativeTicketing", ig: "no", frem: "yes" },
  { key: "rsvp", ig: "no", frem: "yes" },
  { key: "persistentListings", ig: "no", frem: "yes" },
  { key: "pushNotifications", ig: "no", frem: "yes" },
  { key: "discovery", ig: "partial", frem: "yes" },
  { key: "eventAnalytics", ig: "partial", frem: "yes" },
  { key: "calendarSync", ig: "no", frem: "yes" },
] as const;

function StatusIcon({ status }: { status: string }) {
  if (status === "yes" || status === "strong")
    return <Check size={16} className="text-frem-emerald" />;
  if (status === "no") return <X size={16} className="text-text-muted/40" />;
  return <Minus size={16} className="text-text-muted" />;
}

export default function OrganizersPage() {
  const t = useTranslations("organizers");

  return (
    <>
      {/* Hero */}
      <section className="bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/#waitlist"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-surface transition-colors hover:bg-accent-hover"
            >
              {t("cta.waitlist")}
              <ArrowRight size={18} />
            </a>
            <a
              href="https://cal.com/puddlesoy/frem-organizer-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-colors hover:bg-bg"
            >
              {t("cta.call")}
            </a>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="border-t border-border bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("problems.title")}
          </h2>
          <div className="mt-12 space-y-6">
            {PROBLEM_DATA.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="rounded-lg border border-border bg-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      {t(`problems.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {t(`problems.${key}.description`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("features.title")}
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_KEYS.map((key, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div
                  key={key}
                  className="flex items-start gap-3 rounded-lg border border-border p-4"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-text-muted"
                  />
                  <span className="text-sm">{t(`features.${key}`)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-border bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("pricing.title")}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {(["free", "ticketing", "premium"] as const).map((tier) => (
              <div
                key={tier}
                className={`rounded-lg border p-6 ${
                  tier === "ticketing"
                    ? "border-accent bg-surface"
                    : "border-border bg-surface"
                }`}
              >
                <h3 className="font-heading text-lg font-semibold">
                  {t(`pricing.${tier}.name`)}
                </h3>
                <p className="mt-2 font-mono text-2xl font-bold">
                  {t(`pricing.${tier}.price`)}
                </p>
                <p className="mt-3 text-sm text-text-muted">
                  {t(`pricing.${tier}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("comparison.title")}
          </h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 pr-4 font-heading font-semibold"></th>
                  <th className="pb-3 pr-4 text-center font-heading font-semibold text-text-muted">
                    Instagram
                  </th>
                  <th className="pb-3 text-center font-heading font-semibold">
                    Frem
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map(({ key, ig, frem }) => (
                  <tr key={key} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4">
                      {t(`comparison.features.${key}`)}
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <span className="inline-flex justify-center">
                        <StatusIcon status={ig} />
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span className="inline-flex justify-center">
                        <StatusIcon status={frem} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            {t("hero.title")}
          </h2>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="/#waitlist"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-surface transition-colors hover:bg-accent-hover"
            >
              {t("cta.waitlist")}
              <ArrowRight size={18} />
            </a>
            <a
              href="https://cal.com/puddlesoy/frem-organizer-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-colors hover:bg-surface"
            >
              {t("cta.call")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
