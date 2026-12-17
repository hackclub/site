"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { richTags } from "./richTags";
import { HcbTip, OverheadTip, SetupTip, SponsorTip } from "./tips";
import { yearOneCosts } from "./estimate";
function useMoney() {
  const t = useTranslations("HcbLanding.fees");
  const locale = useLocale();
  const dollars = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  });
  function range(amounts: number[]) {
    const [low, high = low] = amounts.map((amount) => dollars.format(amount));
    if (low === high) return low;
    return t(amounts[0] < 0 ? "rangeNegative" : "range", { low, high });
  }
  return { dollars, range };
}
function Balance({
  raised,
  cost,
  plan,
}: {
  raised: number;
  cost: number[];
  plan: keyof ReturnType<typeof yearOneCosts>;
}) {
  const t = useTranslations("HcbLanding.fees");
  const { range } = useMoney();
  const kept = cost.map((value) => raised - value).reverse();
  const sponsor = plan === "sponsor";
  const unknown = sponsor && raised === 0;
  return (
    <dd>
      <span data-cost>{unknown ? t("varies") : range(cost)}</span>
      {!unknown && (
        <small data-kept className={kept[0] < 0 ? "is-caution" : undefined}>
          {t(kept[0] < 0 ? "net" : "youKeep", { amount: range(kept) })}
        </small>
      )}
      {sponsor && (
        <small className={raised < 50000 ? "is-caution" : undefined}>
          {unknown ? t("minimumAtZero") : t("minimumMayApply")}
        </small>
      )}
    </dd>
  );
}

export function Fees() {
  const t = useTranslations("HcbLanding.fees");
  const { dollars } = useMoney();
  const [raised, setRaised] = useState(100000);
  const costs = yearOneCosts(raised);
  return (
    <section id="fees" className="hcb-fees">
      <div className="hcb-wrap hcb-fee-grid">
        <div className="hcb-fee-intro">
          <h2 className="hcb-title">{t.rich("title", richTags)}</h2>
          <p className="hcb-prose">{t("body")}</p>
          <p className="hcb-notice">{t("notice")}</p>
          <a className="hcb-compare-link" href="#comparison">
            {t("compareLink")}
            <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#hcb-arrow-down" />
            </svg>
          </a>
        </div>
        <fieldset className="card hcb-calculator" aria-labelledby="hc-cost-title">
          <div className="hcb-amount">
            <label htmlFor="hc-budget">{t("ifYouRaise")}</label>
            <strong>{dollars.format(raised)}</strong>
          </div>
          <input
            id="hc-budget"
            type="range"
            min="0"
            max="1000000"
            step="10000"
            value={raised}
            onChange={(event) => setRaised(event.currentTarget.valueAsNumber)}
            aria-valuetext={dollars.format(raised)}
          />
          <fieldset className="hcb-presets" aria-label={t("presetsLabel")}>
            {[50000, 100000, 250000, 500000, 1000000].map((value) => (
              <button
                key={value}
                type="button"
                className="btn"
                aria-pressed={raised === value}
                onClick={() => setRaised(value)}
              >
                {value >= 1000000
                  ? t("presetMillions", { amount: value / 1000000 })
                  : t("presetThousands", { amount: value / 1000 })}
              </button>
            ))}
          </fieldset>
          <h3 id="hc-cost-title">{t("yearOneCost")}</h3>
          <dl className="hcb-costs" aria-live="polite" aria-atomic="true">
            <div data-plan="hcb">
              <dt>
                <span>HCB</span>
                <small>
                  {t.rich("hcbDetail", { tip: (label) => <HcbTip id="tip-hcb" label={label} /> })}
                </small>
              </dt>
              <Balance plan="hcb" raised={raised} cost={costs.hcb} />
            </div>
            <div data-plan="sponsor">
              <dt>
                <span>{t("sponsorName")}</span>
                <small>
                  {t.rich("sponsorDetail", {
                    tip: (label) => <SponsorTip id="tip-sponsor" label={label} />,
                  })}
                </small>
              </dt>
              <Balance plan="sponsor" raised={raised} cost={costs.sponsor} />
            </div>
            <div data-plan="nonprofit">
              <dt>
                <span>{t("nonprofitName")}</span>
                <small>
                  {t.rich("nonprofitDetail", {
                    setup: (label) => <SetupTip id="tip-setup" label={label} />,
                    overhead: (label) => <OverheadTip id="tip-overhead" label={label} />,
                  })}
                </small>
              </dt>
              <Balance plan="nonprofit" raised={raised} cost={costs.nonprofit} />
            </div>
          </dl>
          <p className="hcb-fine" hidden={raised >= 50000}>
            {t("fineprint")}
          </p>
        </fieldset>
      </div>
    </section>
  );
}
