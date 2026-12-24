import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import DirectoryPageClient from "../DirectoryPageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildHcbSubpageJsonLd } from "@/lib/hcb-json-ld";
import { buildPageMetadata } from "@/lib/seo";
import { fetchHCBOrganizations } from "@/lib/fiscal-sponsorship-data";

export const dynamic = "force-static";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HcbDirectory" });
  return buildPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    canonical: "/fiscal-sponsorship/directory",
    locale,
  });
}

export default async function DirectoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const organizations = await fetchHCBOrganizations();
  const t = await getTranslations({ locale, namespace: "HcbDirectory" });
  const jsonLd = buildHcbSubpageJsonLd({
    locale,
    path: "/fiscal-sponsorship/directory",
    title: t("metaTitle"),
    description: t("metaDescription"),
    breadcrumb: t("metaTitle"),
  });
  return (
    <>
      <JsonLd data={jsonLd} />
      <DirectoryPageClient organizations={organizations} />
    </>
  );
}
