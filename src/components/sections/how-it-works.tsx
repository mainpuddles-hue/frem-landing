import { useTranslations } from "next-intl";
import { UserCircle, CalendarPlus, Bell, CreditCard, QrCode } from "lucide-react";

const STEP_ICONS = [UserCircle, CalendarPlus, Bell, CreditCard, QrCode] as const;

export function HowItWorksSection() {
  const t = useTranslations("howItWorks");

  return (
    <section id="how-it-works" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((step) => {
            const Icon = STEP_ICONS[step - 1];
            return (
              <div key={step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-border">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <div className="mb-2 font-mono text-xs text-text-muted">
                  {String(step).padStart(2, "0")}
                </div>
                <h3 className="font-heading text-base font-semibold">
                  {t(`steps.${step}.title`)}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {t(`steps.${step}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
