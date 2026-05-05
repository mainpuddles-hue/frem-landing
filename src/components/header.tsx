"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { LocaleSwitcher } from "./locale-switcher";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-heading text-xl font-bold tracking-tight">
          frem
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/jarjestajille"
            className={`text-sm transition-colors hover:text-accent ${
              pathname === "/jarjestajille" ? "text-accent font-medium" : "text-text-muted"
            }`}
          >
            {t("forOrganizers")}
          </Link>
          <Link
            href="/info"
            className={`text-sm transition-colors hover:text-accent ${
              pathname === "/info" ? "text-accent font-medium" : "text-text-muted"
            }`}
          >
            {t("info")}
          </Link>
          <LocaleSwitcher />
          <a
            href={`/${locale}#waitlist`}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-accent-hover"
          >
            {t("joinWaitlist")}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-border bg-surface px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link
              href="/jarjestajille"
              className="text-sm text-text-muted hover:text-accent"
              onClick={() => setMenuOpen(false)}
            >
              {t("forOrganizers")}
            </Link>
            <Link
              href="/info"
              className="text-sm text-text-muted hover:text-accent"
              onClick={() => setMenuOpen(false)}
            >
              {t("info")}
            </Link>
            <LocaleSwitcher />
            <a
              href={`/${locale}#waitlist`}
              className="rounded-lg bg-accent px-4 py-2 text-center text-sm font-medium text-surface"
              onClick={() => setMenuOpen(false)}
            >
              {t("joinWaitlist")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
