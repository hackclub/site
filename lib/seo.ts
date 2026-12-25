import type { Metadata } from "next";
import { getLocaleDomain, routing } from "@/i18n/routing";

export const SITE_NAME = "Hack Club";
export const SITE_TITLE = "Hack Club — Where teens make cool stuff.";
export const SITE_DESCRIPTION =
  "Hack Club is the world's largest nonprofit movement of teenagers making cool projects.";
export const SITE_URL = "https://hackclub.com";

export const HACK_CLUB_ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  logo: "https://assets.hackclub.com/flag-standalone.png",
  sameAs: [
    "https://twitter.com/hackclub",
    "https://github.com/hackclub",
    "https://www.youtube.com/c/HackClubHQ",
    "https://www.instagram.com/starthackclub",
    "https://en.wikipedia.org/wiki/Hack_Club",
    "https://www.wikidata.org/wiki/Q98127305",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "212 Battery St",
    addressLocality: "Burlington",
    addressRegion: "VT",
    postalCode: "05401",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "general inquiries",
    email: "team@hackclub.com",
    telephone: "+1-855-625-4225",
    areaServed: "Worldwide",
    availableLanguage: "English",
  },
};

type PageMetadataInput = {
  title: string;
  description: string;
  canonical: string;
  locale?: string;
  image?: string;
  imageAlt?: string;
  feed?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  canonical,
  locale = routing.defaultLocale,
  image = "https://cdn.hackclub.com/019db4df-dc7a-7270-94b5-df621a60c7ca/splash.png",
  imageAlt = SITE_NAME,
  feed = false,
}: PageMetadataInput): Metadata {
  const origin = getLocaleDomain(locale);
  const path = canonical.startsWith("http")
    ? new URL(canonical).pathname
    : canonical.startsWith("/")
      ? canonical
      : `/${canonical}`;
  const absoluteCanonical = canonical.startsWith("http") ? canonical : `${origin}${path}`;

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${getLocaleDomain(loc)}${path === "/" ? "" : path}`;
  }
  languages["x-default"] = `${getLocaleDomain("en")}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: absoluteCanonical,
      languages,
      types: {
        "text/markdown": path === "/" ? `${origin}/index.md` : `${origin}${path}.md`,
        ...(feed
          ? {
              "application/rss+xml": [
                {
                  url: `${origin}/api/v1/events/rss`,
                  title: "Hack Club events",
                },
              ],
            }
          : {}),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: absoluteCanonical,
      locale:
        locale === "ru"
          ? "ru_RU"
          : locale === "fr"
            ? "fr_FR"
            : locale === "de"
              ? "de_DE"
              : locale === "es"
                ? "es_ES"
                : locale === "az"
                  ? "az_AZ"
                  : locale === "it"
                    ? "it_IT"
                    : locale === "hi"
                      ? "hi_IN"
                      : locale === "pt"
                        ? "pt_BR"
                        : "en_US",

      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function siteUrlForLocale(locale: string): string {
  return getLocaleDomain(locale);
}
