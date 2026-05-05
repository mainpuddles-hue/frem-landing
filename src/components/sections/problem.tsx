"use client";

import { useTranslations } from "next-intl";
import { Users, Megaphone } from "lucide-react";

export function ProblemSection() {
  const t = useTranslations("problem");

  return (
    <section className="border-t border-border bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {/* Attendee card */}
          <div className="group rounded-lg border border-border bg-surface p-8 transition-colors hover:border-accent/20">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-bg">
              <Users size={20} strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-lg font-semibold">{t("attendee.label")}</h3>
            <p className="mt-3 text-text-muted italic leading-relaxed">
              &ldquo;{t("attendee.text")}&rdquo;
            </p>
            <a
              href="#how-it-works"
              className="mt-6 inline-block text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
            >
              {t("attendee.cta")}
            </a>
          </div>

          {/* Organizer card */}
          <div className="group rounded-lg border border-border bg-surface p-8 transition-colors hover:border-accent/20">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-bg">
              <Megaphone size={20} strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-lg font-semibold">{t("organizer.label")}</h3>
            <p className="mt-3 text-text-muted italic leading-relaxed">
              &ldquo;{t("organizer.text")}&rdquo;
            </p>
            <a
              href="#how-it-works"
              className="mt-6 inline-block text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
            >
              {t("organizer.cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
