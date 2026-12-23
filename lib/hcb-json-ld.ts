import { getLocaleDomain } from "@/i18n/routing";
import { HACK_CLUB_ORGANIZATION, SITE_NAME, SITE_URL } from "@/lib/seo";

type HcbJsonLdInput = {
  locale: string;
  title: string;
  description: string;
  /** Returns the raw HcbLanding message for a key, rich text tags included. */
  message: (key: string) => string;
};

const HCB_URL = "https://hcb.hackclub.com";
const PAGE_PATH = "/fiscal-sponsorship";
const HCB_ID = `${SITE_URL}${PAGE_PATH}#hcb`;
const AI_SAFETY_ID = `${SITE_URL}${PAGE_PATH}#ai-safety`;

export const HCB_FEATURES = [
  "donations",
  "integrations",
  "cards",
  "reimbursements",
  "contractors",
  "books",
] as const;

// Same order as Questions.tsx. Each entry lists the messages that make up the visible answer.
export const HCB_FAQ: Record<string, string[]> = {
  whatTitle: ["whatBody"],
  whoTitle: ["whoIntro", "whoBudget", "whoFunder", "whoYouth"],
  adultTitle: ["adultBody"],
  aiTitle: ["aiBody"],
  nonprofitTitle: ["nonprofitBody"],
  grantsTitle: ["grantsBody"],
  readyTitle: ["readyBody"],
  reviewTitle: ["reviewBody"],
  spendTitle: ["spendBody"],
  publicTitle: ["publicBody"],
};

const FISCAL_SPONSORSHIP = {
  "@type": "Thing",
  name: "Fiscal sponsorship",
  sameAs: "https://en.wikipedia.org/wiki/Fiscal_sponsorship",
};
const AI_SAFETY = {
  "@type": "Thing",
  name: "AI safety",
  sameAs: "https://en.wikipedia.org/wiki/AI_safety",
};

// Hack Club is the 501(c)(3). HCB is the service it runs, never the charity itself.
const HACK_FOUNDATION = {
  ...HACK_CLUB_ORGANIZATION,
  legalName: "The Hack Foundation",
  url: SITE_URL,
  nonprofitStatus: "https://schema.org/Nonprofit501c3",
  taxID: "81-2908499",
  identifier: { "@type": "PropertyValue", propertyID: "EIN", value: "81-2908499" },
  sameAs: [
    ...HACK_CLUB_ORGANIZATION.sameAs,
    "https://the.hackfoundation.org/",
    "https://projects.propublica.org/nonprofits/organizations/812908499",
  ],
  knowsAbout: [FISCAL_SPONSORSHIP, AI_SAFETY],
};

// Who HCB sponsors. Listed on every HCB page so none of them reads as teens only.
const HCB_AUDIENCES = [
  "Adult-led charitable projects and nonprofits",
  "AI safety research, policy, and event teams",
  "Teen-led and college student-led projects",
  "Projects that serve young people",
  "Foundations and grantmakers",
];

function plainText(message: string): string {
  return message
    .replace(/<\/p>\s*<p>/g, " ")
    .replace(/<\/?\w+>/g, "")
    .trim();
}

/** Escapes `<` so message text can never close the surrounding script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Describes HCB for search engines and AI agents. Google requires structured data to match what
 * visitors can read, so descriptions and answers come from the page's own messages.
 */
export function buildHcbJsonLd({ locale, title, description, message }: HcbJsonLdInput) {
  const origin = getLocaleDomain(locale);
  const pageUrl = `${origin}${PAGE_PATH}`;
  const text = (key: string) => plainText(message(key));
  const audience = (audienceType: string) => ({ "@type": "Audience", audienceType });
  const organization = { "@id": HACK_CLUB_ORGANIZATION["@id"] };

  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...HACK_FOUNDATION, description: text("about.body") },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: SITE_NAME,
        inLanguage: locale,
        publisher: organization,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${origin}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": HCB_ID },
        about: [{ "@id": HCB_ID }, FISCAL_SPONSORSHIP, AI_SAFETY],
        publisher: organization,
        relatedLink: [
          `${HCB_URL}/for/ai-safety`,
          `${HCB_URL}/for/ai-safety/grantmakers`,
          `${HCB_URL}/for/funders`,
          `${pageUrl}/directory`,
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: origin },
          { "@type": "ListItem", position: 2, name: text("nav.breadcrumb"), item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": HCB_ID,
        name: "HCB",
        alternateName: "HCB by Hack Club",
        serviceType: "Fiscal sponsorship",
        category: "Model A fiscal sponsorship",
        url: pageUrl,
        logo: `${SITE_URL}/fiscal-sponsorship/landing/hcb.svg`,
        sameAs: [HCB_URL, "https://github.com/hackclub/hcb"],
        description: `${text("questions.whatBody")} ${text("tour.intro")}`,
        slogan: text("hero.lead"),
        provider: organization,
        audience: HCB_AUDIENCES.map(audience),
        offers: {
          "@type": "Offer",
          url: `${pageUrl}#fees`,
          description: `${text("fees.body")} ${text("fees.notice")}`,
          offeredBy: organization,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: text("tour.title"),
          itemListElement: HCB_FEATURES.map((feature) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: text(`tour.${feature}.title`),
              description: text(`tour.${feature}.body`),
              provider: organization,
            },
          })),
        },
        availableChannel: [
          {
            "@type": "ServiceChannel",
            name: text("hero.apply"),
            serviceUrl: `${HCB_URL}/applications/new`,
            servicePhone: {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: "hcb@hackclub.com",
              telephone: "+1-844-237-2290",
            },
          },
          {
            "@type": "ServiceChannel",
            name: "HCB for iOS",
            serviceUrl: "https://apps.apple.com/us/app/hcb-by-hack-club/id6465424810",
          },
          {
            "@type": "ServiceChannel",
            name: "HCB for Android",
            serviceUrl: "https://play.google.com/store/apps/details?id=com.hackclub.hcb",
          },
          {
            "@type": "ServiceChannel",
            name: "HCB API",
            serviceUrl: `${HCB_URL}/docs/api`,
          },
          {
            "@type": "ServiceChannel",
            name: "HCB MCP",
            serviceUrl:
              "https://help.hcb.hackclub.com/en/articles/19098606-how-do-i-connect-my-ai-assistant-to-hcb",
          },
        ],
        isRelatedTo: { "@id": AI_SAFETY_ID },
      },
      {
        "@type": "Service",
        "@id": AI_SAFETY_ID,
        name: text("aiSafety.cta"),
        serviceType: "Fiscal sponsorship",
        url: `${HCB_URL}/for/ai-safety`,
        description: text("questions.aiBody"),
        provider: organization,
        audience: audience("AI safety research, policy, and event teams"),
        isRelatedTo: { "@id": HCB_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#questions`,
        url: `${pageUrl}#questions`,
        inLanguage: locale,
        isPartOf: { "@id": `${pageUrl}#webpage` },
        about: { "@id": HCB_ID },
        mainEntity: Object.entries(HCB_FAQ).map(([question, answers]) => ({
          "@type": "Question",
          name: text(`questions.${question}`),
          acceptedAnswer: {
            "@type": "Answer",
            text: answers.map((answer) => text(`questions.${answer}`)).join(" "),
          },
        })),
      },
    ],
  };
}

type HcbSubpageInput = {
  locale: string;
  /** The page's path, such as `/fiscal-sponsorship/mobile`. */
  path: string;
  title: string;
  description: string;
  /** The page's name in the breadcrumb trail. Leave out on `/fiscal-sponsorship` itself. */
  breadcrumb?: string;
  /** Nodes for what the page is about, such as an app or an article. */
  nodes?: (context: { pageUrl: string; organization: { "@id": string } }) => object[];
};

/**
 * Describes a page under /fiscal-sponsorship and ties it to the same organization and HCB service
 * the landing page describes, so search engines and AI agents read every page as part of HCB.
 */
export function buildHcbSubpageJsonLd({
  locale,
  path,
  title,
  description,
  breadcrumb,
  nodes,
}: HcbSubpageInput) {
  const origin = getLocaleDomain(locale);
  const pageUrl = `${origin}${path}`;
  const organization = { "@id": HACK_CLUB_ORGANIZATION["@id"] };
  const trail = [
    { name: SITE_NAME, item: origin },
    { name: "HCB", item: `${origin}${PAGE_PATH}` },
    // Page titles end in the site's name, which the trail already starts with.
    ...(breadcrumb ? [{ name: breadcrumb.split(/\s[|–—]\s/)[0], item: pageUrl }] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      HACK_FOUNDATION,
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: SITE_NAME,
        inLanguage: locale,
        publisher: organization,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${origin}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        about: { "@id": HCB_ID },
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: trail.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...entry,
        })),
      },
      {
        "@type": "Service",
        "@id": HCB_ID,
        name: "HCB",
        alternateName: "HCB by Hack Club",
        serviceType: "Fiscal sponsorship",
        url: `${SITE_URL}${PAGE_PATH}`,
        sameAs: [HCB_URL, "https://github.com/hackclub/hcb"],
        provider: organization,
        audience: HCB_AUDIENCES.map((audienceType) => ({ "@type": "Audience", audienceType })),
      },
      ...(nodes?.({ pageUrl, organization }) ?? []),
    ],
  };
}

export const HCB_ENTITY = { "@id": HCB_ID };
