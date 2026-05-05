import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <div>
          <span className="font-heading text-lg font-bold">frem</span>
          <p className="mt-1 text-sm text-text-muted">{t("tagline")}</p>
        </div>
        <div className="flex items-center gap-6 text-sm text-text-muted">
          <Link href="/privacy" className="hover:text-accent transition-colors">
            {t("privacy")}
          </Link>
          <a href="mailto:hello@frem.events" className="hover:text-accent transition-colors">
            {t("contact")}
          </a>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-text-muted">
        {t("copyright", { year })}
      </div>
    </footer>
  );
}
