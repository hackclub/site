import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LandingPage } from "./_landing/LandingPage";
import FiscalSponsorshipPageClient from "./FiscalSponsorshipPageClient";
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
  // Keep the existing translations until the new content is localized.
  return locale === "en" ? <LandingPage /> : <FiscalSponsorshipPageClient />;
}
