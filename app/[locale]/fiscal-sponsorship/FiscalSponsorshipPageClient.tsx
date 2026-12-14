"use client";

import typography from "./typography.module.css";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeLock } from "@/components/ThemeToggle";
import { Features } from "@/components/fiscal-sponsorship/Features";
import { OrganizationGrid } from "@/components/fiscal-sponsorship/OrganizationSpotlight";
import { ContactBanner } from "@/components/fiscal-sponsorship/ContactBanner";
import { OpenSource } from "@/components/fiscal-sponsorship/OpenSource";
import { SignIn } from "@/components/fiscal-sponsorship/SignIn";
import { FunderLogoMarquee } from "@/components/fiscal-sponsorship/FunderLogoMarquee";
import { Icon } from "@/components/Icon";
import { FISCAL_COLORS, FISCAL_TYPOGRAPHY } from "@/components/fiscal-sponsorship/constants";
import { MOCK_ORGANIZATIONS } from "@/lib/fiscal-sponsorship-data";
import { BtnArrowSvg } from "@/components/landing/btn-arrow";

const V = FISCAL_TYPOGRAPHY.sectionPaddingV;
const H = FISCAL_TYPOGRAPHY.sectionPaddingH;

const FEATURED_ORGANIZATIONS = MOCK_ORGANIZATIONS;

function AiSafetyCallout() {
  const t = useTranslations("Hcb");

  return (
    <div className="callout">
      <a href="https://hcb.hackclub.com/for/ai-safety">
        <div>
          <h2>{t("grantAlertTitle")}</h2>
          <p>{t("grantAlertBody")}</p>
        </div>
        <span>
          {t("grantAlertCta")} <span aria-hidden="true">→</span>
        </span>
      </a>
      <style jsx>{`
        .callout {
          position: relative;
          max-width: 1200px;
          margin: -40px auto 0;
          padding: 0 clamp(16px, 4vw, 64px);
          font-family: var(--font-phantom);
        }
        a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px;
          background: white;
          color: #17171d;
          padding: clamp(18px, 2.2vw, 22px) clamp(20px, 2.8vw, 28px);
          border: 2px solid #2f8df6;
          border-radius: 20px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          text-decoration: none;
        }
        a:hover {
          border-color: #2376ae;
        }
        a:focus-visible {
          outline: 3px solid #2376ae;
          outline-offset: 3px;
        }
        a > div {
          flex: 1 1 460px;
        }
        h2 {
          font-size: clamp(21px, 2vw, 26px);
          font-weight: 800;
          line-height: 1.15;
          margin: 0;
          text-wrap: balance;
        }
        p {
          font-size: 16px;
          line-height: 1.4;
          margin: 5px 0 0;
          color: #434c55;
          text-wrap: pretty;
        }
        a > span {
          background: linear-gradient(180deg, #4fc3ff 0%, #2f8df6 100%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 44px;
          font-size: 15px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          line-height: 1.2;
          box-shadow: 0 8px 18px rgba(37, 99, 235, 0.24);
          text-align: center;
          color: white;
          border-radius: 40px;
          padding: 8px 22px;
        }
        @media (max-width: 480px) {
          a > span {
            padding: 10px 12px;
            font-size: 14px;
            letter-spacing: 0.01em;
          }
        }
        a:hover > span {
          filter: brightness(0.92);
        }
      `}</style>
    </div>
  );
}

function MobileAppSection() {
  const t = useTranslations("Hcb");
  const [mobileInstalls, setMobileInstalls] = useState(0);

  useEffect(() => {
    fetch("https://hcb.hackclub.com/stats")
      .then((res) => res.json())
      .then((data) => setMobileInstalls(data.mobile_installs || 0))
      .catch(() => {});
  }, []);

  const features = [
    {
      icon: "view",
      title: t("pocketFeatureSpendingTitle"),
      body: t("pocketFeatureSpendingBody"),
    },
    {
      icon: "bolt-circle",
      title: t("pocketFeatureTapTitle"),
      body: t("pocketFeatureTapBody"),
    },
    {
      icon: "card",
      title: t("pocketFeatureCardsTitle"),
      body: t("pocketFeatureCardsBody"),
    },
    {
      icon: "docs",
      title: t("pocketFeatureReceiptsTitle"),
      body: t("pocketFeatureReceiptsBody"),
    },
  ];

  return (
    <section
      style={{
        paddingTop: V,
        paddingBottom: V,
        paddingLeft: H,
        paddingRight: H,
        backgroundColor: FISCAL_COLORS.background,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 400,
              color: FISCAL_COLORS.text,
              margin: 0,
              marginBottom: "1rem",
              lineHeight: 1.1,
            }}
          >
            {t.rich("pocketTitle", {
              primary: (chunks) => <span style={{ color: FISCAL_COLORS.primary }}>{chunks}</span>,
            })}
          </h2>
          <p
            style={{
              fontSize: "20px",
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              color: FISCAL_COLORS.text,
              margin: 0,
              marginBottom: "1.5rem",
              lineHeight: 1.5,
            }}
          >
            {t("pocketBody")}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            {features.map((f) => (
              <div
                key={f.icon}
                style={{
                  padding: "1.25rem",
                  backgroundColor: FISCAL_COLORS.lightGray,
                  borderRadius: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                    gap: "0.5rem",
                  }}
                >
                  <strong
                    style={{
                      fontSize: "15px",
                      fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                      color: FISCAL_COLORS.text,
                      lineHeight: 1.3,
                    }}
                  >
                    {f.title}
                  </strong>
                  <div style={{ color: FISCAL_COLORS.primary, flexShrink: 0 }}>
                    <Icon glyph={f.icon} size={30} />
                  </div>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                    color: FISCAL_COLORS.text,
                    opacity: 0.8,
                    lineHeight: 1.4,
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/fiscal-sponsorship/mobile"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "12px 24px",
              backgroundColor: FISCAL_COLORS.primary,
              color: "white",
              borderRadius: "9999px",
              fontSize: "16px",
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            {t("readOurStory")}
            <Icon glyph="view-forward" size={20} />
          </Link>
        </div>
        <div
          style={{
            position: "relative",
            borderRadius: "20px",
            overflow: "hidden",
            background: "linear-gradient(to right, #fcc8bf, #ffce33)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {mobileInstalls > 0 && (
            <span
              style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                backgroundColor: "white",
                color: "#33383f",
                fontSize: "14px",
                fontWeight: "bold",
                padding: "6px 16px",
                borderRadius: "30px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                zIndex: 1,
              }}
            >
              {t("installs", { count: mobileInstalls.toLocaleString() })}
            </span>
          )}
          <Image
            src="/fiscal-sponsorship/mobile-mockup.webp"
            alt={t("mobileMockupAlt")}
            loading="eager"
            width={400}
            height={800}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div {
            grid-template-columns: 1fr !important;
          }
          section > div > div:last-child {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

function FeesSection() {
  const t = useTranslations("Hcb");

  return (
    <section
      id="fees"
      style={{
        paddingTop: V,
        paddingBottom: V,
        paddingLeft: H,
        paddingRight: H,
        backgroundColor: FISCAL_COLORS.lightGray,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 400,
              color: "#2376ae",
              margin: 0,
              marginBottom: "1rem",
              lineHeight: 1.0,
            }}
          >
            {t("feesTitle")}
            <br />
            {t("feesRate")}
          </h2>
          <p
            style={{
              fontSize: "15px",
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              color: "#687578",
              margin: 0,
              lineHeight: 1.6,
              maxWidth: "52ch",
            }}
          >
            {t("feesBody")}
          </p>
        </div>
        <div>
          <p
            style={{
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              fontSize: "clamp(18px, 2vw, 24px)",
              lineHeight: 1.6,
              margin: 0,
              background:
                "linear-gradient(to right, #f06844 0%, #ee4c54 25%, #d45e95 50%, #9c6ca6 75%, #6583c1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {t("noLegalFees")}
            <br />
            {t("noStartupFees")}
            <br />
            {t("noTransactionFees")}
            <br />
            {t("noCardIssuingFees")}
            <br />
            {t("noSubscriptionFees")}
            <br />
            {t("noCheckDepositFees")}
            <br />
            {t("noCreditCardProcessingFees")}
          </p>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function BuiltByHackClub() {
  const t = useTranslations("Hcb");

  return (
    <section
      style={{
        paddingTop: V,
        paddingBottom: V,
        paddingLeft: H,
        paddingRight: H,
        backgroundColor: FISCAL_COLORS.background,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        <a
          href="https://outernet.hackclub.com/"
          style={{ display: "block", borderRadius: "16px", overflow: "hidden" }}
        >
          <Image
            src="https://cdn.hackclub.com/019db857-4b48-7633-9df8-a4b335a251ef/bigCollage.webp"
            alt={t("builtByCollageAlt")}
            width={600}
            height={400}
            style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
          />
        </a>
        <div>
          <h2
            style={{
              fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 400,
              color: FISCAL_COLORS.text,
              margin: 0,
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}
          >
            {t("builtByTitle")}
          </h2>
          <p
            style={{
              fontSize: "17px",
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              color: FISCAL_COLORS.text,
              margin: 0,
              marginBottom: "1rem",
              lineHeight: 1.6,
            }}
          >
            {t.rich("builtByP1", {
              home: (chunks) => (
                <Link
                  href="/"
                  style={{ color: FISCAL_COLORS.primaryText, textDecoration: "underline" }}
                >
                  {chunks}
                </Link>
              ),
            })}
          </p>
          <p
            style={{
              fontSize: "17px",
              fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
              color: FISCAL_COLORS.text,
              margin: 0,
              marginBottom: "1.5rem",
              lineHeight: 1.6,
            }}
          >
            {t("builtByP2")}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.75rem",
              color: "#687578",
              lineHeight: 1.5,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={28}
              height={28}
              viewBox="0 0 16 16"
              aria-hidden
              style={{ flexShrink: 0, fill: "#2376ae", marginTop: "2px" }}
            >
              <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M2.04 4.326c.325 1.329 2.532 2.54 3.717 3.19.48.263.793.434.743.484q-.121.12-.242.234c-.416.396-.787.749-.758 1.266.035.634.618.824 1.214 1.017.577.188 1.168.38 1.286.983.082.417-.075.988-.22 1.52-.215.782-.406 1.48.22 1.48 1.5-.5 3.798-3.186 4-5 .138-1.243-2-2-3.5-2.5-.478-.16-.755.081-.99.284-.172.15-.322.279-.51.216-.445-.148-2.5-2-1.5-2.5.78-.39.952-.171 1.227.182.078.099.163.208.273.318.609.304.662-.132.723-.633.039-.322.081-.671.277-.867.434-.434 1.265-.791 2.028-1.12.712-.306 1.365-.587 1.579-.88A7 7 0 1 1 2.04 4.327Z" />
            </svg>
            <span style={{ fontSize: "15px", fontFamily: FISCAL_TYPOGRAPHY.bodyFont }}>
              {t.rich("builtByEnvironment", {
                fossil: (chunks) => (
                  <a
                    href="https://www.ffisolutions.com/the-carbon-underground-200-500/"
                    style={{ color: "#2376ae", textDecoration: "none" }}
                  >
                    {chunks}
                  </a>
                ),
              })}
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const subscribeReferral = () => () => {};
const getReferralSnapshot = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get("referral") || params.get("tub_program");
};

export default function FiscalSponsorshipPage() {
  const t = useTranslations("Hcb");
  const referralParam = useSyncExternalStore<string | null>(
    subscribeReferral,
    getReferralSnapshot,
    () => null,
  );

  useEffect(() => {
    if (referralParam) {
      document.cookie = `referral=${encodeURIComponent(referralParam)}; path=/; max-age=31536000`;
    }
  }, [referralParam]);

  return (
    <>
      <ThemeLock />
      <Navbar invertColors />
      <main className={typography.page} id="main" tabIndex={-1}>
        <header
          style={{
            position: "relative",
            paddingTop: "80px",
            paddingBottom: "78px",
            backgroundColor: "rgb(104, 41, 205)",
            backgroundImage: `
              radial-gradient(ellipse at 5% 5%, #ec555c 0%, rgba(236,85,92,0) 75%),
              radial-gradient(ellipse at 95% 5%, #dc71a1 0%, rgba(220,113,161,0) 75%),
              radial-gradient(ellipse at 95% 95%, #fcc8bf 0%, rgba(252,200,191,0) 75%),
              radial-gradient(ellipse at 5% 95%, #ffce33 0%, rgba(255,206,51,0) 75%)
            `,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              backgroundSize: "48px 48px",
              backgroundImage: `linear-gradient(to right, #fcc8bf 1px, transparent 1px),
                                linear-gradient(to bottom, #fcc8bf 1px, transparent 1px)`,
              backgroundPosition: "top center",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.5) 10%, white 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.5) 10%, white 100%)",
              opacity: 0.18,
            }}
          />

          <div
            className="fiscal-hero-grid"
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              paddingLeft: "clamp(24px, 4vw, 64px)",
              paddingRight: "clamp(24px, 4vw, 64px)",
              color: "white",
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 270px",
              gap: "2rem",
              alignItems: "center",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <h1
                style={{
                  color: "white",
                  margin: 0,
                }}
              >
                <span style={{ display: "block" }}>{t("heroTitleLine1")}</span>{" "}
                {t("heroTitleLine2")}
              </h1>

              <p
                style={{
                  fontSize: "clamp(17px, 1.6vw, 20px)",
                  fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                  color: "white",
                  margin: 0,
                  marginTop: "1.5rem",
                  marginBottom: "2rem",
                  lineHeight: 1.5,
                  maxWidth: "68ch",
                }}
              >
                {t.rich("heroBody", {
                  strong: (chunks) => <strong>{chunks}</strong>,
                  sub: (chunks) => (
                    <span style={{ display: "block", marginTop: "0.75rem" }}>{chunks}</span>
                  ),
                })}
              </p>

              {referralParam && (
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.2)",
                    padding: "1rem",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    backdropFilter: "blur(8px)",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                    marginBottom: "1.5rem",
                    maxWidth: "55ch",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      color: "white",
                      fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                    }}
                  >
                    <strong>{t("referredBy")}</strong> {referralParam}
                  </p>
                </div>
              )}

              <div
                className="hero-actions"
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap" as const,
                  alignItems: "center",
                }}
              >
                <a
                  href="https://hcb.hackclub.com/applications/new"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    width: "min(100%, 175px)",
                    minHeight: "50px",
                    padding: "0 16px",
                    background: "linear-gradient(180deg, #4fc3ff 0%, #2f8df6 100%)",
                    color: "white",
                    borderRadius: "9999px",
                    fontSize: "17px",
                    fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                    textDecoration: "none",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.24)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("applyNow")}
                </a>
                <a
                  href="https://hcb.hackclub.com/for/funders"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    minWidth: "160px",
                    minHeight: "50px",
                    padding: "0 22px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1.5px solid rgba(255, 255, 255, 0.8)",
                    color: "white",
                    borderRadius: "9999px",
                    fontSize: "16px",
                    fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                    textDecoration: "none",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("forFunders")}
                </a>
                <SignIn />
              </div>
            </div>

            <div
              className="fiscal-hero-art"
              style={{ justifyContent: "center", alignItems: "center" }}
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
                style={{
                  opacity: 0.5,
                  width: "100%",
                  maxWidth: "300px",
                  height: "auto",
                  color: "white",
                }}
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16 31C28 31 31 28 31 16C31 4 28 1 16 1C4 1 1 4 1 16C1 28 4 31 16 31Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 4"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M16.0003 8.018C15.9593 8.032 15.8963 8.056 15.8063 8.096C15.5673 8.199 15.2832 8.347 14.9183 8.556C14.1762 8.98 13.2473 9.579 12.2023 10.317C10.9954 11.1683 10.4485 11.5969 9.76695 12.1311C9.26201 12.5269 8.68316 12.9806 7.70725 13.707C7.31725 14.098 6.68325 14.098 6.29325 13.707C5.90225 13.317 5.90225 12.683 6.29325 12.293C8.5005 10.5 8.89925 10.201 11.0483 8.683C12.1283 7.921 13.1373 7.27 13.9263 6.819C14.3273 6.59 14.7063 6.394 15.0033 6.264C15.2653 6.149 15.6423 6 16.0003 6C16.3583 6 16.7353 6.149 16.9973 6.264C17.2943 6.394 17.6733 6.59 18.0743 6.819C18.8632 7.27 19.8723 7.921 20.9523 8.683C23.1012 10.201 23.5 10.5 25.7073 12.293C26.0983 12.683 26.0983 13.317 25.7073 13.707C25.3173 14.098 24.6833 14.098 24.2932 13.707C23.3173 12.9806 22.7385 12.5269 22.2336 12.1311C21.552 11.5969 21.0051 11.1683 19.7983 10.317C18.7533 9.579 17.8243 8.98 17.0823 8.556C16.7173 8.347 16.4333 8.199 16.1943 8.096C16.1043 8.056 16.0413 8.032 16.0003 8.018ZM7 24C7 23.448 7.448 23 8 23H24C24.552 23 25 23.448 25 24C25 24.552 24.552 25 24 25H8C7.448 25 7 24.552 7 24ZM15 21C15 21.552 15.448 22 16 22C16.552 22 17 21.552 17 21V14C17 13.448 16.552 13 16 13C15.448 13 15 13.448 15 14V21ZM21 22C20.448 22 20 21.552 20 21V14C20 13.448 20.448 13 21 13C21.552 13 22 13.448 22 14V21C22 21.552 21.552 22 21 22ZM10 21C10 21.552 10.448 22 11 22C11.552 22 12 21.552 12 21V14C12 13.448 11.552 13 11 13C10.448 13 10 13.448 10 14V21Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          <FunderLogoMarquee />

          <style jsx>{`
            .fiscal-hero-art {
              display: flex;
            }
            @media (max-width: 560px) {
              .hero-actions > a {
                flex: 1 1 130px;
                min-width: 0 !important;
                width: auto !important;
                font-size: 15px !important;
                padding: 0 10px !important;
                white-space: normal !important;
                text-align: center;
              }
              .hero-actions :global(.fiscal-signin) {
                margin: 0 auto;
              }
            }
            @media (max-width: 900px) {
              .fiscal-hero-grid {
                grid-template-columns: 1fr !important;
              }
              .fiscal-hero-art {
                display: none;
              }
            }
          `}</style>
        </header>

        <AiSafetyCallout />

        <Features />

        <FeesSection />

        <section
          id="organizations"
          style={{
            paddingTop: V,
            paddingBottom: V,
            paddingLeft: H,
            paddingRight: H,
            backgroundColor: FISCAL_COLORS.lightGray,
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 400,
                color: FISCAL_COLORS.text,
                margin: 0,
                marginBottom: "1.5rem",
                lineHeight: 1.1,
                maxWidth: "20ch",
              }}
            >
              {t("orgsTitle")}
            </h2>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap" as const,
                gap: "2rem",
                marginBottom: "2.5rem",
              }}
            >
              <StatItem value="$100M+" label={t("statProcessed")} />
              <StatItem value="6500+" label={t("statProjects")} />
              <StatItem value="2018" label={t("statSince")} />
            </div>

            <OrganizationGrid organizations={FEATURED_ORGANIZATIONS} />

            <div
              style={{
                marginTop: "2rem",
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Link
                href="/fiscal-sponsorship/directory"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "14px 28px",
                  background: "linear-gradient(to right, #687578, #33383f)",
                  color: "white",
                  borderRadius: "9999px",
                  fontSize: "18px",
                  fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                  textDecoration: "none",
                  fontWeight: 500,
                  whiteSpace: "nowrap" as const,
                }}
              >
                {t("seeMoreOrgs")} <BtnArrowSvg />
              </Link>
            </div>
          </div>
        </section>

        <MobileAppSection />

        <BuiltByHackClub />

        <OpenSource />

        <section
          id="apply"
          style={{
            position: "relative",
            padding: "80px 24px",
            backgroundImage: `
              radial-gradient(ellipse at 5% 5%, #e86494 0%, rgba(232,100,148,0) 75%),
              radial-gradient(ellipse at 95% 5%, #e86494 0%, rgba(232,100,148,0) 75%),
              radial-gradient(ellipse at 95% 95%, #baa8d3 0%, rgba(186,168,211,0) 75%),
              radial-gradient(ellipse at 5% 95%, #fa9f69 0%, rgba(250,159,105,0) 75%)
            `,
            backgroundColor: "rgb(104, 41, 205)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              backgroundSize: "48px 48px",
              backgroundImage: `linear-gradient(to right, #fcc8bf 1px, transparent 1px),
                                linear-gradient(to bottom, #fcc8bf 1px, transparent 1px)`,
              backgroundPosition: "top left",
              maskImage: "linear-gradient(180deg, transparent 0%, white 3%)",
              WebkitMaskImage: "linear-gradient(180deg, transparent 0%, white 3%)",
              opacity: 0.1,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <a href="https://hcb.hackclub.com/applications/new">
              <button
                style={{
                  backgroundColor: "white",
                  color: "#17171d",
                  fontSize: "clamp(40px, 8vw, 96px)",
                  padding: "24px clamp(24px, 6vw, 80px)",
                  borderRadius: "16px",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  mixBlendMode: "screen" as const,
                }}
              >
                {t("applyNow")}
              </button>
            </a>
          </div>
        </section>

        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p
        style={{
          fontFamily: FISCAL_TYPOGRAPHY.headlineFont,
          fontSize: "clamp(28px, 3.5vw, 42px)",
          fontWeight: 700,
          color: FISCAL_COLORS.text,
          margin: 0,
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontSize: "16px",
          fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
          color: FISCAL_COLORS.text,
          margin: 0,
          opacity: 0.7,
          marginTop: "4px",
        }}
      >
        {label}
      </p>
    </div>
  );
}
