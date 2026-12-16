import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { Tip } from "./Tip";
export function Comparison({
  copy,
  fees,
}: {
  copy: LandingCopy["comparison"];
  fees: LandingCopy["fees"];
}) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  return (
    <section className="hcb-compare" id="comparison" aria-labelledby="hc-compare-title">
      <div className="hcb-wrap">
        <h2 id="hc-compare-title" className="hcb-title">
          {t("title")}
        </h2>
        <p className="hcb-prose">{t("intro")}</p>
        <table
          aria-labelledby="hc-compare-title"
          aria-describedby="hc-startup-note hc-compare-note"
        >
          <colgroup>
            <col />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{t("start")}</th>
              <th scope="col">
                <span className="hcb-compare-brand">
                  <img src="/fiscal-sponsorship/hcb.svg" alt="" />
                  HCB
                </span>
              </th>
              <th scope="col">{t("other")}</th>
              <th scope="col">{t("nonprofit")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("time")}</th>
              <td>{t("days")}</td>
              <td>
                <span className="hcb-range">4 – 8+</span> {t("weeks")}
              </td>
              <td>
                <span className="hcb-range">6 – 12</span> {t("months")}{" "}
                <span className="hcb-qualifier">(IRS)</span>
              </td>
            </tr>
            <tr>
              <th scope="row">{t("costs")}</th>
              <td>$0</td>
              <td>{t("varies")}</td>
              <td aria-describedby="hc-startup-note">
                <span className="hcb-range">$5k – $15k</span>{" "}
                <span className="hcb-qualifier">{t("estimate")}</span>
              </td>
            </tr>
            <tr>
              <th scope="row">{t("fees")}</th>
              <td>{t("flat")}</td>
              <td aria-describedby="hc-compare-note">
                <Tip id="tip-comparison-sponsor" label="8 – 15%">
                  <strong>{fees.feeTitle}</strong>
                  {fees.feeBody}
                </Tip>{" "}
                {t("estimate")}
                <small>{t("minimum")}</small>
              </td>
              <td aria-describedby="hc-startup-note">
                <span className="hcb-range">20 – 30%</span>{" "}
                <span className="hcb-qualifier">{t("estimate")}</span>
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                {t("team")}
              </th>
            </tr>
            <tr>
              <th scope="row">{t("tools")}</th>
              <td>
                <svg
                  className="hcb-check"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={t("included")}
                >
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>{t("varies")}</td>
              <td>{t("software")}</td>
            </tr>
            <tr>
              <th scope="row">{t("books")}</th>
              <td>
                <svg
                  className="hcb-check"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={t("included")}
                >
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>
                <svg
                  className="hcb-check"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={t("included")}
                >
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>{t("yourTeam")}</td>
            </tr>
            <tr>
              <th scope="row">{t("payroll")}</th>
              <td>
                <svg
                  className="hcb-check"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={t("included")}
                >
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>{t("varies")}</td>
              <td>{t("yourTeam")}</td>
            </tr>
            <tr>
              <th scope="row">{t("sign")}</th>
              <td>{t("sponsor")}</td>
              <td>{t("sponsor")}</td>
              <td>{t("yourTeam")}</td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                {t("review")}
              </th>
            </tr>
            <tr>
              <th scope="row">{t("history")}</th>
              <td>
                <a href="https://the.hackfoundation.org/" target="_blank" rel="noopener noreferrer">
                  {t("clean")}
                </a>
              </td>
              <td>{t("varies")}</td>
              <td>{t("none")}</td>
            </tr>
            <tr>
              <th scope="row">{t("filings")}</th>
              <td>
                <a href="https://the.hackfoundation.org/" target="_blank" rel="noopener noreferrer">
                  {t("public")}
                </a>
              </td>
              <td>{t("varies")}</td>
              <td>{t("none")}</td>
            </tr>
            <tr>
              <th scope="row">{t("largest")}</th>
              <td>$5M</td>
              <td>{t("varies")}</td>
              <td>{t("none")}</td>
            </tr>
          </tbody>
        </table>
        <p className="hcb-source" id="hc-startup-note">
          {t.rich("startupNote", {
            range: (chunks) => <span className="hcb-range">{chunks}</span>,
          })}
        </p>
        <p className="hcb-source" id="hc-compare-note">
          {t.rich("sponsorNote", {
            survey: (chunks) => (
              <a
                href="https://www.socialimpactcommons.org/s/2023-Fiscal-Sponsor-Field-Scan-Report_FIN.pdf#page=20"
                target="_blank"
                rel="noopener noreferrer"
              >
                {chunks}
              </a>
            ),
            guide: (chunks) => (
              <a
                href="https://law.northeastern.edu/wp-content/uploads/2025/11/Nonprofit-QA-Resource-Fiscal-Sponsorships.pdf#page=2"
                target="_blank"
                rel="noopener noreferrer"
              >
                {chunks}
              </a>
            ),
            range: (chunks) => <span className="hcb-range">{chunks}</span>,
          })}
        </p>
      </div>
    </section>
  );
}
