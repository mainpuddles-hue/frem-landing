import { useTranslations } from "next-intl";

const ROW_KEYS = ["reach", "marketing", "stories", "algorithm", "brand"] as const;

export function WhyFremSection() {
  const t = useTranslations("whyFrem");

  return (
    <section className="border-t border-border bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-center text-text-muted">{t("subtitle")}</p>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 pr-4 font-heading font-semibold text-text-muted">
                  {t("columns.igGood")}
                </th>
                <th className="pb-3 pr-4 font-heading font-semibold text-text-muted">
                  {t("columns.igMissing")}
                </th>
                <th className="pb-3 font-heading font-semibold">
                  {t("columns.fremSolves")}
                </th>
              </tr>
            </thead>
            <tbody>
              {ROW_KEYS.map((key) => (
                <tr key={key} className="border-b border-border last:border-0">
                  <td className="py-4 pr-4 text-text-muted">
                    {t(`rows.${key}.ig`)}
                  </td>
                  <td className="py-4 pr-4 text-text-muted line-through decoration-border">
                    {t(`rows.${key}.missing`)}
                  </td>
                  <td className="py-4 font-medium">{t(`rows.${key}.frem`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
