"use client";
import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { useState, type CSSProperties } from "react";
import { estimate } from "./estimate";
import { Tip } from "./Tip";
import { useDollars } from "./useDollars";

function Amount({ value }: { value: number }) {
  const money = useDollars();
  return value < 0 ? <span className="is-neg">{money(value)}</span> : money(value);
}
function AmountRange({
  values: [low, high],
  separator,
}: {
  values: readonly [number, number];
  separator: string;
}) {
  if (low === high) return <Amount value={low} />;
  return (
    <>
      <Amount value={low} />
      {low < 0 ? " " + separator + " " : " – "}
      <Amount value={high} />
    </>
  );
}

export function Fees({ copy }: { copy: LandingCopy["fees"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  const [raised, setRaised] = useState(100000);
  const result = estimate(raised);
  const money = useDollars();
  function range([low, high]: readonly [number, number]) {
    return low === high ? money(low) : [money(low), t("to"), money(high)].join(" ");
  }
  const minimum = t(raised === 0 ? "zeroMinimum" : "minimum");
  return (
    <section id="fees" className="hcb-fees">
      <div className="hcb-wrap hcb-fee-grid">
        <div className="hcb-fee-intro">
          <h2 className="hcb-title">
            {t.rich("title", { line: (chunks) => <span>{chunks}</span> })}
          </h2>
          <p className="hcb-prose">{t("intro")}</p>
          <p className="hcb-notice">{t("extras")}</p>
          <a className="hcb-compare-link" href="#comparison">
            {t("compare")}
            <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#hcb-arrow-down" />
            </svg>
          </a>
        </div>
        <fieldset className="hcb-calculator" aria-labelledby="hc-kept-title">
          <div className="hcb-amount">
            <label htmlFor="hc-budget">{t("raise")}</label>
            <strong id="hc-raised">{money(raised)}</strong>
          </div>
          <input
            id="hc-budget"
            type="range"
            min="0"
            max="1000000"
            step="10000"
            value={raised}
            onChange={(e) => setRaised(e.currentTarget.valueAsNumber)}
            aria-valuetext={money(raised)}
            style={{ "--progress": raised / 10000 + "%" } as CSSProperties}
          />
          <fieldset className="hcb-presets" aria-label={t("presets")}>
            {[50000, 100000, 250000, 500000, 1000000].map((value) => (
              <button
                key={value}
                type="button"
                title={money(value)}
                aria-pressed={value === raised}
                onClick={() => setRaised(value)}
              >
                {value === 1000000 ? "$1M" : "$" + value / 1000 + "k"}
              </button>
            ))}
          </fieldset>
          <h3 id="hc-kept-title">{t("kept")}</h3>
          <dl className="hcb-kept">
            <div className="is-hcb">
              <dt>
                HCB<small>{t("hcbFee")}</small>
              </dt>
              <dd id="hc-net">
                <span className="hcb-keep-label">{t("youKeep")}</span>
                {money(result.hcb)}
              </dd>
            </div>
            <div>
              <dt>
                {t("other")}
                <small>
                  <Tip id="tip-sponsor" label={t("feeLabel")}>
                    <strong>{t("feeTitle")}</strong>
                    {t("feeBody")}
                  </Tip>{" "}
                  {t("estimate")}
                </small>
              </dt>
              <dd>
                <span className="hcb-keep-label">{t("youKeep")}</span>
                <span id="hc-other">
                  <AmountRange separator={t("to")} values={result.other} />
                </span>
                <small id="hc-minimum" className={raised === 0 ? "is-caution" : undefined}>
                  {minimum}
                </small>
              </dd>
            </div>
            <div>
              <dt>
                {t("newOrg")}
                <small>
                  <Tip id="tip-setup" label={t("setupLabel")}>
                    <strong>{t("setupTitle")}</strong>
                    {t("setupBody")}
                  </Tip>{" "}
                  +{" "}
                  <Tip id="tip-overhead" label={t("overheadLabel")}>
                    <strong>{t("overheadTitle")}</strong>
                    {t("overheadBody")}
                  </Tip>{" "}
                  {t("estimate")} · {t("wait")}
                </small>
              </dt>
              <dd id="hc-new">
                <span className="hcb-keep-label">{t("youKeep")}</span>
                <AmountRange separator={t("to")} values={result.nonprofit} />
              </dd>
            </div>
          </dl>
          <p className="hcb-fine">{t("note", { raised: money(raised), fee: money(result.fee) })}</p>
          <output className="hc-sr" aria-atomic="true">
            {t("summary", {
              raised: money(raised),
              hcb: money(result.hcb),
              other: range(result.other),
              minimum,
              nonprofit: range(result.nonprofit),
            })}
          </output>
        </fieldset>
      </div>
    </section>
  );
}
