import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DIPageClient } from "./DIPageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildHcbSubpageJsonLd } from "@/lib/hcb-json-ld";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HcbDI" });
  return buildPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    canonical: "/fiscal-sponsorship/destination-imagination",
    // DI's official dark-background logo, unmodified, with its brand-guide clear space.
    image: "/fiscal-sponsorship/destination-imagination/og-image.png",
    imageAlt: t("ogImageAlt"),
    locale,
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "HcbDI" });
  const jsonLd = buildHcbSubpageJsonLd({
    locale,
    path: "/fiscal-sponsorship/destination-imagination",
    title: t("metaTitle"),
    description: t("metaDescription"),
    breadcrumb: t("metaTitle"),
  });
  return (
    <>
      <JsonLd data={jsonLd} />
      <DIPageClient />
    </>
  );
}
