import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import MobilePageClient from "../MobilePageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildHcbSubpageJsonLd, HCB_ENTITY } from "@/lib/hcb-json-ld";
import { buildPageMetadata } from "@/lib/seo";

const IMAGE = "https://cdn.hackclub.com/019c76ba-15be-7e16-b6a7-adca9ccae9c0/Ueb-LA.png";
const STORES = {
  iOS: "https://apps.apple.com/us/app/hcb-by-hack-club/id6465424810",
  Android: "https://play.google.com/store/apps/details?id=com.hackclub.hcb",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HcbMobile" });
  return buildPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    canonical: "/fiscal-sponsorship/mobile",
    image: IMAGE,
    imageAlt: t("metaImageAlt"),
    locale,
  });
}

export default async function MobilePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "HcbMobile" });
  const jsonLd = buildHcbSubpageJsonLd({
    locale,
    path: "/fiscal-sponsorship/mobile",
    title: t("metaTitle"),
    description: t("metaDescription"),
    breadcrumb: "HCB Mobile",
    nodes: ({ pageUrl, organization }) => [
      ...Object.entries(STORES).map(([operatingSystem, installUrl]) => ({
        "@type": "MobileApplication",
        "@id": `${pageUrl}#${operatingSystem.toLowerCase()}`,
        name: "HCB",
        alternateName: "HCB Mobile",
        description: t("metaDescription"),
        operatingSystem,
        applicationCategory: "FinanceApplication",
        url: installUrl,
        installUrl,
        image: IMAGE,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: organization,
        isPartOf: HCB_ENTITY,
      })),
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#post`,
        headline: t("metaImageAlt"),
        datePublished: "2025-12-02",
        image: IMAGE,
        inLanguage: locale,
        author: {
          "@type": "Person",
          name: "Mohamad Mortada",
          url: "https://github.com/Mohamad-Mortada",
        },
        publisher: organization,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        about: HCB_ENTITY,
      },
    ],
  });
  return (
    <>
      <JsonLd data={jsonLd} />
      <MobilePageClient />
    </>
  );
}
