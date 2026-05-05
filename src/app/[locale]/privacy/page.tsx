import { useTranslations } from "next-intl";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tietosuoja",
};

export default function PrivacyPage() {
  const t = useTranslations("privacy");

  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          {t("title")}
        </h1>

        <div className="prose mt-12 max-w-none text-text-muted [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-text [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4">
          <h2>1. Rekisterinpitäjä</h2>
          <p>
            Frem (Puddles Oy)<br />
            hello@frem.events<br />
            Helsinki, Suomi
          </p>

          <h2>2. Kerättävät tiedot</h2>
          <p>Keräämme seuraavia tietoja waitlist-lomakkeiden kautta:</p>
          <ul>
            <li>Sähköpostiosoite</li>
            <li>Kaupunki</li>
            <li>Kiinnostuksen kohteet (kategoriat)</li>
            <li>Järjestäjätyyppi ja tapahtumamäärä (järjestäjille)</li>
            <li>Organisaation nimi (vapaaehtoinen)</li>
          </ul>

          <h2>3. Tietojen käyttötarkoitus</h2>
          <p>
            Tietoja käytetään ainoastaan Fremin ennakkotiedotukseen ja tuotekehityksen
            ohjaamiseen. Emme myy tai jaa tietojasi kolmansille osapuolille
            markkinointitarkoituksiin.
          </p>

          <h2>4. Tietojen säilytys</h2>
          <p>
            Tietoja säilytetään Supabase-palvelussa (EU-palvelimet). Voit milloin tahansa
            pyytää tietojesi poistamista lähettämällä sähköpostia osoitteeseen
            hello@frem.events.
          </p>

          <h2>5. Analytiikka</h2>
          <p>
            Käytämme Plausible Analyticsia, joka on GDPR-yhteensopiva eikä käytä
            evästeitä tai kerää henkilötietoja.
          </p>

          <h2>6. Kolmannen osapuolen palvelut</h2>
          <ul>
            <li>Supabase — tietojen tallennus (EU)</li>
            <li>Resend — sähköpostiviestit</li>
            <li>Vercel — hosting</li>
            <li>Plausible — analytiikka (EU)</li>
            <li>Cal.com — ajanvaraus</li>
          </ul>

          <h2>7. Oikeutesi</h2>
          <p>
            GDPR:n mukaisesti sinulla on oikeus: tarkistaa tietosi, pyytää niiden
            korjaamista tai poistamista, rajoittaa käsittelyä ja siirtää tietosi.
            Yhteydenotot: hello@frem.events.
          </p>

          <h2>8. Muutokset</h2>
          <p>
            Pidätämme oikeuden päivittää tätä tietosuojaselostetta. Muutoksista
            tiedotetaan tällä sivulla.
          </p>

          <p className="text-sm">Päivitetty: toukokuu 2026</p>
        </div>
      </div>
    </section>
  );
}
