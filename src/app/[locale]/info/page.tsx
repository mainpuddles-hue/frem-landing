import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Info",
};

export default function InfoPage() {
  const t = useTranslations("info");

  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          {t("title")}
        </h1>

        {/* Story */}
        <div className="mt-12">
          <h2 className="font-heading text-xl font-semibold">{t("story.title")}</h2>
          <p className="mt-4 leading-relaxed text-text-muted">{t("story.text")}</p>
        </div>

        {/* Team */}
        <div className="mt-12">
          <h2 className="font-heading text-xl font-semibold">{t("team.title")}</h2>
          <ul className="mt-4 space-y-2 text-text-muted">
            <li>{t("team.puddles")}</li>
            <li>{t("team.waltteri")}</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="mt-12">
          <h2 className="font-heading text-xl font-semibold">{t("contact.title")}</h2>
          <a
            href="mailto:hello@frem.events"
            className="mt-4 inline-flex items-center gap-2 text-text-muted transition-colors hover:text-accent"
          >
            <Mail size={16} strokeWidth={1.5} />
            {t("contact.email")}
          </a>
        </div>

        <p className="mt-12 text-sm text-text-muted">{t("focus")}</p>
      </div>
    </section>
  );
}
