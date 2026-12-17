import { useTranslations } from "next-intl";
import { HcbTip, OverheadTip, SetupTip, SponsorTip, WaitTip } from "./tips";
export function Comparison() {
  const t = useTranslations("HcbLanding.comparison");
  return (
    <section className="hcb-compare" id="comparison" aria-labelledby="hc-compare-title">
      <div className="hcb-wrap">
        <h2 id="hc-compare-title" className="hcb-title">
          {t("title")}
        </h2>
        <p className="hcb-prose">{t("body")}</p>
        <table aria-labelledby="hc-compare-title">
          <colgroup>
            <col />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{t("gettingStarted")}</th>
              <th scope="col">
                <span className="hcb-compare-brand">
                  <img src="/fiscal-sponsorship/landing/hcb.svg" alt="" />
                  HCB
                </span>
              </th>
              <th scope="col">{t("colSponsor")}</th>
              <th scope="col">{t("colNonprofit")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("timeLabel")}</th>
              <td>{t("timeHcb")}</td>
              <td>
                {t.rich("timeSponsor", {
                  range: (chunks) => <span className="hcb-range">{chunks}</span>,
                })}
              </td>
              <td aria-label={t("timeNonprofit")}>
                <WaitTip id="tip-comparison-wait" label={t("timeNonprofit")} />
              </td>
            </tr>
            <tr>
              <th scope="row">{t("startupLabel")}</th>
              <td>$0</td>
              <td>{t("varies")}</td>
              <td aria-label={t("startupNonprofit")}>
                <SetupTip id="tip-comparison-setup" label={t("startupNonprofit")} />
              </td>
            </tr>
            <tr>
              <th scope="row">{t("feesLabel")}</th>
              <td aria-label={t("feesHcb")}>
                <HcbTip id="tip-comparison-hcb" label={t("feesHcb")} />
              </td>
              <td aria-label={t("feesSponsor")}>
                <SponsorTip id="tip-comparison-sponsor" label={t("feesSponsor")} />

                <small>{t("feesSponsorNote")}</small>
              </td>
              <td aria-label={t("feesNonprofit")}>
                <OverheadTip id="tip-comparison-overhead" label={t("feesNonprofit")} />
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                {t("teamGroup")}
              </th>
            </tr>
            <tr>
              <th scope="row">{t("toolsLabel")}</th>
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
              <td>{t("toolsNonprofit")}</td>
            </tr>
            <tr>
              <th scope="row">{t("bookkeepingLabel")}</th>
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
              <th scope="row">{t("payrollLabel")}</th>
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
              <th scope="row">{t("signsLabel")}</th>
              <td>{t("signsSponsor")}</td>
              <td>{t("signsSponsor")}</td>
              <td>{t("yourTeam")}</td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                {t("fundersGroup")}
              </th>
            </tr>
            <tr>
              <th scope="row">{t("auditLabel")}</th>
              <td>
                <a href="https://the.hackfoundation.org/">{t("auditHcb")}</a>
              </td>
              <td>{t("varies")}</td>
              <td>{t("noneYet")}</td>
            </tr>
            <tr>
              <th scope="row">{t("form990Label")}</th>
              <td>
                <a href="https://the.hackfoundation.org/">{t("form990Hcb")}</a>
              </td>
              <td>{t("varies")}</td>
              <td>{t("noneYet")}</td>
            </tr>
            <tr>
              <th scope="row">{t("largestLabel")}</th>
              <td>{t("largestHcb")}</td>
              <td>{t("varies")}</td>
              <td>{t("noneYet")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
