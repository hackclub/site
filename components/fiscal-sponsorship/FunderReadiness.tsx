"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { FISCAL_COLORS, FISCAL_TYPOGRAPHY } from "./constants";
import { FUNDERS, PROOF_FUNDER_LOGOS } from "./funders";
import { withHcbRef } from "@/app/[locale]/fiscal-sponsorship/referral";
import { useHcbRef } from "@/app/[locale]/fiscal-sponsorship/useReferral";

type QuoteItem = {
  key: "jasmine" | "richard";
  avatar: string;
  ledgerHref: string;
};

const QUOTES: QuoteItem[] = [
  {
    key: "jasmine",
    avatar: "/fiscal-sponsorship/quotes/jasmine-sun.webp",
    ledgerHref: "https://hcb.hackclub.com/reboot",
  },
  {
    key: "richard",
    avatar: "/fiscal-sponsorship/quotes/richard-littauer.webp",
    ledgerHref: "https://hcb.hackclub.com/curioss",
  },
];

function extLink(href: string) {
  return (chunks: ReactNode) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="fr-inline-link">
      {chunks}
    </a>
  );
}

const ROLE_LINKS = {
  reboot: extLink("https://joinreboot.org"),
  ford: extLink(FUNDERS.ford.href),
  omidyar: extLink(FUNDERS.omidyar.href),
  nyt: extLink(
    "https://www.nytimes.com/2026/04/30/opinion/ai-labor-work-force-silicon-valley.html",
  ),
  ezra: extLink("https://www.nytimes.com/2026/08/04/opinion/ezra-klein-podcast-jasmine-sun.html"),
  curioss: extLink("https://curioss.org"),
  sloan: extLink(FUNDERS.sloan.href),
  sustain: extLink("https://sustainoss.org"),
};

export function FunderReadiness() {
  const t = useTranslations("HcbFunderReadiness");
  const hcbRef = useHcbRef();

  return (
    <section id="funder-ready" className="fr-section">
      <div className="fr-container">
        <h2 className="fr-title">{t("title")}</h2>
        <div className="fr-top">
          <div className="fr-copy">
            <p className="fr-subhead">{t("subhead")}</p>
          </div>
          <div className="fr-links">
            <a href="https://the.hackfoundation.org" target="_blank" rel="noopener noreferrer">
              {t("auditsLink")} <span aria-hidden="true">→</span>
            </a>
            <a
              href={withHcbRef("https://hcb.hackclub.com/for/funders", hcbRef)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("fundersLink")} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <ul className="fr-logos" aria-label={t("logosAriaLabel")}>
          {PROOF_FUNDER_LOGOS.map((funder) => (
            <li key={funder.name}>
              <a
                href={funder.href}
                target="_blank"
                rel="noopener noreferrer"
                className="fr-logo-link"
              >
                <img
                  src={funder.src}
                  alt={funder.name}
                  title={funder.name}
                  loading="lazy"
                  decoding="async"
                  style={{ height: `${funder.height}px`, width: "auto" }}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="fr-quotes">
          {QUOTES.map((item) => (
            <figure key={item.key} className="fr-quote">
              <blockquote>“{t(`${item.key}Quote`)}”</blockquote>
              <figcaption>
                <img
                  src={item.avatar}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <div className="fr-author-row">
                    <strong>{t(`${item.key}Name`)}</strong>
                    <a
                      href={item.ledgerHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fr-raised"
                    >
                      {t(`${item.key}Raised`)}
                    </a>
                  </div>
                  <span className="fr-role">{t.rich(`${item.key}Role`, ROLE_LINKS)}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="fr-facts">
          <p>
            <strong>{t("fact1Title")}.</strong> {t("fact1Body")}
          </p>
          <p>
            <strong>{t("fact2Title")}.</strong> {t("fact2Body")}
          </p>
          <p>
            <strong>{t("fact3Title")}.</strong> {t("fact3Body")}
          </p>
        </div>
      </div>

      <style jsx>{`
        .fr-section {
          padding: ${FISCAL_TYPOGRAPHY.sectionPaddingV} ${FISCAL_TYPOGRAPHY.sectionPaddingH};
          background: ${FISCAL_COLORS.lightGray};
          font-family: ${FISCAL_TYPOGRAPHY.bodyFont};
        }
        .fr-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .fr-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1rem 2rem;
          flex-wrap: wrap;
        }
        .fr-copy {
          flex: 1 1 560px;
          min-width: 0;
        }
        .fr-title {
          margin: 0 0 0.75rem;
          font-family: ${FISCAL_TYPOGRAPHY.headlineFont};
          font-size: clamp(32px, 4vw, 40px);
          font-weight: 400;
          line-height: 1.2;
          color: ${FISCAL_COLORS.text};
        }
        .fr-subhead {
          margin: 0;
          font-size: 20px;
          line-height: 1.5;
          color: ${FISCAL_COLORS.text};
        }
        .fr-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          align-items: center;
          padding-bottom: 3px;
        }
        .fr-links a {
          font-size: 17px;
          font-weight: 700;
          color: ${FISCAL_COLORS.primaryText};
          text-decoration: none;
          white-space: nowrap;
        }
        .fr-links a:hover {
          text-decoration: underline;
        }
        .fr-links a:focus-visible {
          outline: 2px solid #2376ae;
          outline-offset: 3px;
          border-radius: 4px;
        }
        .fr-logos {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1.35rem 1.75rem;
          align-items: center;
          list-style: none;
          margin: 2.75rem 0 2rem;
          padding: 0;
        }
        .fr-logos li {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
        }
        .fr-logo-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 100%;
          border-radius: 6px;
        }
        .fr-logo-link:focus-visible {
          outline: 2px solid #2376ae;
          outline-offset: 4px;
        }
        .fr-logos img {
          display: block;
          max-width: 100%;
          object-fit: contain;
          filter: brightness(0);
          opacity: 0.72;
          transition: opacity 0.2s ease;
        }
        .fr-logo-link:hover img,
        .fr-logo-link:focus-visible img {
          opacity: 1;
        }
        .fr-quotes {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.25rem 3.5rem;
          padding: 2.5rem 0;
          border-top: 1px solid #f0f2f5;
        }
        .fr-quote {
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .fr-quote blockquote {
          margin: 0;
          flex: 1;
          font-size: 19px;
          line-height: 1.45;
          color: ${FISCAL_COLORS.text};
        }
        .fr-quote figcaption {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          min-height: 92px;
        }
        .fr-quote img {
          width: 48px;
          height: 48px;
          border-radius: 9999px;
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid rgba(0, 0, 0, 0.08);
        }
        .fr-quote figcaption > div {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          min-width: 0;
        }
        .fr-author-row {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0.25rem 0.6rem;
        }
        .fr-quote strong {
          font-size: 17px;
          font-weight: 700;
          color: ${FISCAL_COLORS.text};
        }
        .fr-raised {
          font-size: 15px;
          font-weight: 700;
          color: ${FISCAL_COLORS.primaryText};
          text-decoration: none;
        }
        .fr-raised:hover {
          text-decoration: underline;
        }
        .fr-raised:focus-visible {
          outline: 2px solid #2376ae;
          outline-offset: 3px;
          border-radius: 4px;
        }
        .fr-role {
          font-size: 15px;
          line-height: 1.4;
          color: #4a5568;
        }
        .fr-quote :global(.fr-inline-link) {
          color: #2d3748;
          text-decoration: underline;
          text-decoration-color: rgba(45, 55, 72, 0.35);
          text-underline-offset: 2px;
          transition:
            color 0.15s ease,
            text-decoration-color 0.15s ease;
        }
        .fr-quote :global(.fr-inline-link:hover) {
          color: ${FISCAL_COLORS.primaryText};
          text-decoration-color: ${FISCAL_COLORS.primaryText};
        }
        .fr-quote :global(.fr-inline-link:focus-visible) {
          outline: 2px solid #2376ae;
          outline-offset: 2px;
          border-radius: 3px;
        }
        .fr-facts {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem 2rem;
          padding-top: 2rem;
          border-top: 1px solid #f0f2f5;
        }
        .fr-facts p {
          margin: 0;
          font-size: 18px;
          line-height: 1.4;
          color: ${FISCAL_COLORS.text};
        }
        @media (max-width: 960px) {
          .fr-logos {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .fr-quotes {
            grid-template-columns: 1fr;
          }
          .fr-quote figcaption {
            min-height: 0;
          }
          .fr-facts {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .fr-section {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
        @media (max-width: 520px) {
          .fr-logos {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.1rem 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
