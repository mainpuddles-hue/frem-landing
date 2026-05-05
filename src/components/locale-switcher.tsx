"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const otherLocale = locale === "fi" ? "en" : "fi";
  const label = locale === "fi" ? "EN" : "FI";

  function handleSwitch() {
    router.replace(
      { pathname } as Parameters<typeof router.replace>[0],
      { locale: otherLocale }
    );
  }

  return (
    <button
      onClick={handleSwitch}
      className="text-sm font-medium text-text-muted transition-colors hover:text-accent"
      aria-label={`Switch to ${otherLocale}`}
    >
      {label}
    </button>
  );
}
