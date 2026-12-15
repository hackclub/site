"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { FISCAL_COLORS, FISCAL_TYPOGRAPHY } from "./constants";

const COMPARISON_ROWS = ["cost", "time", "software", "compliance", "mission"] as const;

export function FeesSection() {
  const t = useTranslations("HcbFees");

  return (
    <section id="fees" className="fees-section">
      <div className="fees-container">
        <div className="fees-top">
          <div className="fees-lead">
            <h2 className="fees-title">
              {t("title")}
              <br />
              {t("rate")}
            </h2>
            <p className="fees-subhead">{t("subhead")}</p>
            <p className="fees-subhead" style={{ marginBottom: "1.5rem" }}>
              {t("missionCovers")}
            </p>
            <div className="fees-mission">
              <h3>{t("missionTitle")}</h3>
              <p>{t("missionNonprofit")}</p>
            </div>
          </div>

          <figure className="fees-figure">
            <div className="fees-photo">
              <Image
                src="/fiscal-sponsorship/good-for-good.webp"
                alt={t("photoAlt")}
                width={1280}
                height={961}
                sizes="(max-width: 900px) 100vw, 560px"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 45%",
                  display: "block",
                }}
              />
            </div>
            <figcaption className="fees-caption">{t("photoCaption")}</figcaption>
          </figure>
        </div>

        <table className="fees-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">{t("colCategory")}</span>
              </th>
              <th scope="col" className="fees-col-hcb">
                {t("colHcb")}
              </th>
              <th scope="col">{t("colTraditional")}</th>
              <th scope="col">{t("colDiy")}</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr key={row}>
                <th scope="row" className="fees-row-label">
                  {t(`rows.${row}.label`)}
                </th>
                <td className="fees-cell-hcb" data-label={t("colHcb")}>
                  {t(`rows.${row}.hcb`)}
                </td>
                <td data-label={t("colTraditional")}>{t(`rows.${row}.traditional`)}</td>
                <td data-label={t("colDiy")}>{t(`rows.${row}.diy`)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="fees-footnote">{t("footnote")}</p>
      </div>

      <style jsx>{`
        .fees-section {
          padding: ${FISCAL_TYPOGRAPHY.sectionPaddingV} ${FISCAL_TYPOGRAPHY.sectionPaddingH};
          background: ${FISCAL_COLORS.background};
          font-family: ${FISCAL_TYPOGRAPHY.bodyFont};
        }
        .fees-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .fees-top {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: 2rem 3.5rem;
          align-items: start;
          margin-bottom: 2.75rem;
        }
        .fees-title {
          margin: 0 0 0.85rem;
          font-family: ${FISCAL_TYPOGRAPHY.headlineFont};
          font-size: clamp(28px, 3.5vw, 40px);
          font-weight: 400;
          color: #2376ae;
          line-height: 1.1;
        }
        .fees-subhead {
          margin: 0 0 1rem;
          font-size: 18px;
          line-height: 1.5;
          color: ${FISCAL_COLORS.text};
          max-width: 46ch;
          text-wrap: balance;
        }
        .fees-mission {
          max-width: 56ch;
        }
        .fees-mission h3 {
          margin: 0 0 0.4rem;
          font-family: ${FISCAL_TYPOGRAPHY.bodyFont};
          font-size: 18px;
          font-weight: 700;
          color: ${FISCAL_COLORS.primaryText};
          line-height: 1.3;
        }
        .fees-mission p {
          margin: 0;
          font-size: 17px;
          line-height: 1.55;
          color: #434c55;
        }
        .fees-mission p + p {
          margin-top: 0.7rem;
        }
        .fees-figure {
          margin: 0;
        }
        .fees-photo {
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
        }
        .fees-caption {
          margin-top: 0.65rem;
          font-size: 14px;
          line-height: 1.45;
          color: #687578;
        }
        .fees-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-variant-numeric: tabular-nums;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
        }
        .fees-table thead th {
          padding: 0.9rem 1rem;
          font-size: 15px;
          font-weight: 700;
          color: #687578;
          border-bottom: 1px solid #d8e0e8;
        }
        .fees-table thead th:first-child {
          padding-left: 0;
        }
        .fees-table thead .fees-col-hcb {
          color: #2376ae;
          font-size: 16px;
        }
        .fees-table tbody tr:not(:last-child) th,
        .fees-table tbody tr:not(:last-child) td {
          border-bottom: 1px solid #eaeff4;
        }
        .fees-row-label {
          padding: 0.9rem 1rem 0.9rem 0;
          font-size: 16px;
          font-weight: 700;
          color: ${FISCAL_COLORS.text};
          white-space: nowrap;
          width: 18%;
        }
        .fees-table td {
          padding: 0.9rem 1rem;
          font-size: 16px;
          line-height: 1.45;
          color: #687578;
          width: 27%;
        }
        .fees-table .fees-cell-hcb {
          color: ${FISCAL_COLORS.text};
          font-weight: 700;
          width: 28%;
        }
        .fees-footnote {
          margin: 0.85rem 0 0;
          font-size: 14px;
          line-height: 1.45;
          color: #687578;
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          clip-path: inset(50%);
          white-space: nowrap;
          border: 0;
        }
        @media (max-width: 900px) {
          .fees-top {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }
        @media (max-width: 768px) {
          .fees-section {
            padding-left: 16px;
            padding-right: 16px;
          }
          .fees-subhead {
            font-size: 17px;
          }
          .fees-mission p {
            font-size: 16px;
          }
          .fees-table thead {
            display: none;
          }
          .fees-table,
          .fees-table tbody,
          .fees-table tr,
          .fees-table th,
          .fees-table td {
            display: block;
            width: 100% !important;
            box-sizing: border-box;
          }
          .fees-table tbody tr {
            padding: 0.95rem 0;
          }
          .fees-table tbody tr:not(:last-child) {
            border-bottom: 1px solid #e2e8f0;
          }
          .fees-table tbody tr:not(:last-child) th,
          .fees-table tbody tr:not(:last-child) td {
            border-bottom: none;
          }
          .fees-row-label {
            padding: 0 0 0.4rem;
            font-size: 17px;
            white-space: normal;
          }
          .fees-table td {
            padding: 0.2rem 0;
            font-size: 15.5px;
          }
          .fees-table td::before {
            content: attr(data-label) ": ";
            font-weight: 700;
            color: #687578;
          }
          .fees-table .fees-cell-hcb::before {
            color: #2376ae;
          }
        }
      `}</style>
    </section>
  );
}
