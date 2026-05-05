import { useTranslations } from "next-intl";
import { Users, Store, Heart } from "lucide-react";

const AUDIENCE_DATA = [
  { key: "attendees", icon: Users },
  { key: "organizers", icon: Store },
  { key: "communities", icon: Heart },
] as const;

export function AudiencesSection() {
  const t = useTranslations("audiences");

  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {AUDIENCE_DATA.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="rounded-lg border border-border bg-bg p-8"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
                <Icon size={20} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold">
                {t(`${key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {t(`${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
