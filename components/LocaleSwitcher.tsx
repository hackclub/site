"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing, localeDomains, type AppLocale } from "@/i18n/routing";

const localeNames: Record<AppLocale, string> = {
  en: "English",
  ru: "Русский",
  it: "Italiano",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  az: "Azərbaycanca",
  hi: "हिन्दी",
};

function originFor(locale: AppLocale): string {
  const { protocol, hostname, port } = window.location;
  if (hostname !== "localhost" && !hostname.endsWith(".localhost")) {
    return localeDomains[locale];
  }
  const host = locale === routing.defaultLocale ? "localhost" : `${locale}.localhost`;
  return `${protocol}//${host}${port ? `:${port}` : ""}`;
}

export function LocaleSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations("Footer");

  return (
    <label
      className="footer-locale-switcher"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "var(--paper)",
        opacity: 0.8,
        fontSize: 16,
        fontFamily: "var(--font-phantom)",
        cursor: "pointer",
        transition: "opacity 0.15s",
      }}
    >
      <img
        src={`/flags/${locale}.svg`}
        alt=""
        width={20}
        height={20}
        style={{ display: "block" }}
      />
      <span>{localeNames[locale]}</span>
      <select
        aria-label={t("language")}
        value={locale}
        onChange={(e) => {
          const next = e.target.value as AppLocale;
          if (next === locale) return;
          window.location.href = `${originFor(next)}${pathname}${window.location.search}`;
        }}
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0,
          cursor: "pointer",
          fontSize: 16,
        }}
      >
        {routing.locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
