"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "../../i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("LanguageSwitcher");
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "pt" ? "en" : "pt";

  return (
    <button
      type="button"
      className="ico mono"
      id="lang"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      aria-label={t("label")}
    >
      {nextLocale}
    </button>
  );
}
