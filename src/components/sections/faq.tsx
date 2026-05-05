"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_KEYS = [
  "replaceIg",
  "launch",
  "pricing",
  "categories",
  "whyNow",
  "tackbird",
  "cities",
  "luma",
] as const;

export function FaqSection() {
  const t = useTranslations("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-border bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        <div className="mt-12 divide-y divide-border">
          {FAQ_KEYS.map((key, index) => (
            <div key={key}>
              <button
                className="flex w-full items-center justify-between py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="pr-4 font-medium">
                  {t(`items.${key}.q`)}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-text-muted transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <p className="pb-5 text-sm leading-relaxed text-text-muted">
                  {t(`items.${key}.a`)}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
