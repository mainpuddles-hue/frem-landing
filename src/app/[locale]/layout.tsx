import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsProviders } from "@/components/analytics";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://frem.events"
  ),
  title: {
    default: "Frem — Pohjolan paikalliset tapahtumat",
    template: "%s | Frem",
  },
  description:
    "Seuraa lempi-baarejasi, klubejasi ja järjestäjiäsi. Saat ilmoituksen heti kun he julkaisevat jotain — ja ostat lipun yhdellä klikkauksella.",
  keywords: [
    "tapahtumat",
    "Helsinki tapahtumat",
    "Pohjola tapahtumat",
    "pikkujärjestäjien työkalut",
    "lipunmyynti",
    "Luma vaihtoehto",
    "Lippu.fi pikkujärjestäjille",
  ],
  openGraph: {
    title: "Frem — Pohjolan paikalliset tapahtumat",
    description:
      "Seuraa lempi-baarejasi, klubejasi ja järjestäjiäsi. Osta lippu yhdellä klikkauksella.",
    type: "website",
    locale: "fi_FI",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frem — Pohjolan paikalliset tapahtumat",
    description:
      "Seuraa lempi-baarejasi, klubejasi ja järjestäjiäsi. Osta lippu yhdellä klikkauksella.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <AnalyticsProviders />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
