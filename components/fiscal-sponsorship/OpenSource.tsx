"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/Icon";
import { FISCAL_COLORS, FISCAL_TYPOGRAPHY } from "./constants";

type OpenSourceProps = {
  announcementHref?: string;
};

export function OpenSource({
  announcementHref = "/fiscal-sponsorship/open-source",
}: OpenSourceProps) {
  const t = useTranslations("Hcb");
  const isExternal = announcementHref.startsWith("http");

  return (
    <section
      style={{
        paddingTop: FISCAL_TYPOGRAPHY.sectionPaddingV,
        paddingBottom: FISCAL_TYPOGRAPHY.sectionPaddingV,
        paddingLeft: FISCAL_TYPOGRAPHY.sectionPaddingH,
        paddingRight: FISCAL_TYPOGRAPHY.sectionPaddingH,
        backgroundColor: FISCAL_COLORS.lightGray,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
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
            {t("openSourceTitle")}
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
            {t("openSourceBody")}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              marginTop: "1.5rem",
            }}
          >
            <a
              href="https://github.com/hackclub/hcb"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                boxSizing: "border-box",
                minHeight: "48px",
                padding: "12px 24px",
                backgroundColor: "transparent",
                border: `1px solid ${FISCAL_COLORS.primary}`,
                color: FISCAL_COLORS.primaryText,
                borderRadius: "9999px",
                fontSize: "16px",
                lineHeight: 1.2,
                fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
                textDecoration: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = FISCAL_COLORS.primary;
                el.style.color = "white";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = "transparent";
                el.style.color = FISCAL_COLORS.primaryText;
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "20px",
                  height: "20px",
                }}
              >
                <Icon glyph="github" size={20} />
              </span>
              {t("starOnGithub")}
            </a>

            {isExternal ? (
              <a
                href={announcementHref}
                target="_blank"
                rel="noopener noreferrer"
                style={announcementButtonStyle}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "1";
                }}
              >
                {t("readAnnouncement")}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                  }}
                >
                  <Icon glyph="view-forward" size={18} />
                </span>
              </a>
            ) : (
              <Link
                href={announcementHref}
                style={announcementButtonStyle}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "1";
                }}
              >
                {t("readAnnouncement")}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                  }}
                >
                  <Icon glyph="view-forward" size={18} />
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          section {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}

const announcementButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  boxSizing: "border-box",
  minHeight: "48px",
  padding: "12px 24px",
  backgroundColor: "rgba(255, 255, 255, 0.85)",
  border: "1px solid rgba(23, 23, 29, 0.14)",
  color: FISCAL_COLORS.text,
  borderRadius: "9999px",
  fontSize: "16px",
  lineHeight: 1.2,
  fontFamily: FISCAL_TYPOGRAPHY.bodyFont,
  textDecoration: "none",
  cursor: "pointer",
  transition: "all 0.2s ease",
} as const;
