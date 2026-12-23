import { LandingPage } from "./_landing/LandingPage";
import { landingLocales } from "./_landing/locales";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import FiscalSponsorshipPageClient from "./FiscalSponsorshipPageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildHcbJsonLd, buildHcbSubpageJsonLd } from "@/lib/hcb-json-ld";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hcb" });
  return buildPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    canonical: "/fiscal-sponsorship",
    locale,
  });
}

export default async function FiscalSponsorshipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const meta = await getTranslations({ locale, namespace: "Hcb" });
  if (!landingLocales.some((enabled) => enabled === locale)) {
    // The earlier page has no FAQ or product tour to describe, so this covers the basics.
    const basics = buildHcbSubpageJsonLd({
      locale,
      path: "/fiscal-sponsorship",
      title: meta("metaTitle"),
      description: meta("metaDescription"),
    });
    return (
      <>
        <JsonLd data={basics} />
        <FiscalSponsorshipPageClient />
      </>
    );
  }

  const landing = await getTranslations({ locale, namespace: "HcbLanding" });
  const jsonLd = buildHcbJsonLd({
    locale,
    title: meta("metaTitle"),
    description: meta("metaDescription"),
    message: (key) => landing.raw(key),
  });
  return (
    <>
      <JsonLd data={jsonLd} />
      <LandingPage />
    </>
  );
}
