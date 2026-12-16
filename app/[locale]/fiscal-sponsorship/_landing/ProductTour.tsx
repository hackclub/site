"use client";
import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { useRef, useState } from "react";

const features = [
  {
    id: "donations",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 21S2 14 2 8.5C2 3 8 1.2 12 6.3 16 1.2 22 3 22 8.5 22 14 12 21 12 21Z" />
      </svg>
    ),
  },
  {
    id: "cards",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M2 10h20M6 15h3" />
      </svg>
    ),
  },
  {
    id: "reimbursements",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="m16 3 5 5-5 5m5-5H3m5 3-5 5 5 5m-5-5h18" />
      </svg>
    ),
  },
] as const;
export function ProductTour({ copy }: { copy: LandingCopy["tour"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  const [active, setActive] = useState<(typeof features)[number]>(features[0]);
  const [expanded, setExpanded] = useState(true);
  function windowProps(id: (typeof features)[number]["id"]) {
    const hidden = active.id !== id;
    return {
      className: [
        "hcb-window",
        id === "donations" ? "hcb-gift" : "",
        hidden ? "" : "is-active",
      ].join(" "),
      "data-img": id,
      "aria-hidden": hidden,
      inert: hidden,
    };
  }

  return (
    <section id="how-it-works" className="hcb-tour">
      <div className="hcb-wrap">
        <h2 className="hcb-title">{t("title")}</h2>
        <div className="hcb-columns">
          <div>
            <p className="hcb-prose">{t("intro")}</p>
            <div className="hcb-choices">
              {features.map((feature) => {
                const open = expanded && active === feature;
                const panelId = "hc-t-" + feature.id;
                return (
                  <div key={feature.id} className="hcb-choice">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => {
                        setActive(feature);
                        setExpanded(!open);
                      }}
                    >
                      {feature.icon}
                      {t(`${feature.id}Title`)}
                    </button>
                    <div
                      className="hcb-choice-panel"
                      id={panelId}
                      data-open={open}
                      aria-hidden={!open}
                    >
                      <div className="hcb-choice-inner">
                        <p>{t(`${feature.id}Body`)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <figure className="hcb-demo" data-show={active.id} aria-label={t("label")}>
              <svg className="hcb-wing" viewBox="0 0 490 490" aria-hidden="true" fill="none">
                <path
                  d="M-22 365C265 326 343 25 154 66S-182 518 162 414 727-91 245 200 200 571 551 207"
                  stroke="currentColor"
                  strokeWidth="37"
                  strokeLinecap="round"
                />
              </svg>
              <div {...windowProps("cards")}>
                <img
                  src="/fiscal-sponsorship/destination-imagination/screenshots/cards.19f3c6f6.webp"
                  alt={t("cardsAlt")}
                />
              </div>
              <div {...windowProps("donations")}>
                <SampleGift copy={copy} />
              </div>
              <div {...windowProps("reimbursements")}>
                <img
                  src="/fiscal-sponsorship/destination-imagination/screenshots/reimbursements.4e516fff.webp"
                  alt={t("expensesAlt")}
                />
              </div>
            </figure>
            <div className="hcb-mini-foot">
              <span aria-live="polite" id="hc-demo-caption">
                {t(`${active.id}Caption`)}
              </span>
              <a
                className="hcb-foot-link"
                href="https://hcb.hackclub.com/reboot"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("ledger")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The sample never collects payment details or submits a donation.
function SampleGift({ copy }: { copy: LandingCopy["tour"] }) {
  const locale = useLocale();
  const t = createTranslator({ locale, messages: copy });
  const amountInput = useRef<HTMLInputElement>(null);
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
  });
  const [monthly, setMonthly] = useState(false);
  const [amount, setAmount] = useState("50.00");
  const [coverFees, setCoverFees] = useState(false);
  const [preview, setPreview] = useState(false);
  const cents = Math.round(Number(amount) * 100);
  // Reboot covers a 7% fee. Round up to the next cent, as HCB does.
  const fee = Math.ceil((cents * 7) / 93);
  return (
    <>
      <fieldset className="hcb-frequency" aria-label={t("frequency")} inert={preview}>
        <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>
          {t("once")}
        </button>
        <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>
          {t("monthly")}
        </button>
      </fieldset>
      <div className="hcb-gift-body">
        <div id="hc-gift-options" inert={preview}>
          <label className="hcb-gift-field">
            {t("name")}
            <input type="text" autoComplete="off" placeholder="John Smith" />
          </label>
          <label className="hcb-gift-field">
            {t("email")}
            <small>{t("emailHint", { monthly: monthly ? "yes" : "no" })}</small>
            <input type="email" autoComplete="off" placeholder="jsmith@gmail.com" />
          </label>
          <label className="hcb-gift-field">
            {t("message")}
            <small>{t("note")}</small>
            <textarea rows={2} placeholder={t("encouragement")} />
          </label>
          <label className="hcb-gift-field">
            {t("amount")}
            <span className="hcb-gift-amount">
              <b>$</b>
              <input
                ref={amountInput}
                type="number"
                min="1"
                max="999999.99"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={(e) => {
                  if (e.target.validity.valid) setAmount((cents / 100).toFixed(2));
                }}
              />
              {monthly && t("perMonth")}
            </span>
          </label>
          <div className="hcb-gift-row">
            <label className="hcb-gift-check">
              <input type="checkbox" />
              {t("goods")}
            </label>
            <details className="hcb-gift-info" name="gift-info">
              <summary aria-label={t("goodsHint")}></summary>
              <p>{t("goodsHint")}</p>
            </details>
          </div>
          <div className="hcb-gift-row">
            <label className="hcb-gift-check">
              <input
                type="checkbox"
                checked={coverFees}
                onChange={(e) => setCoverFees(e.target.checked)}
              />
              {t("coverFees", { fee: money.format(fee / 100) })}
            </label>
            <details className="hcb-gift-info" name="gift-info">
              <summary aria-label={t("feeHint")}></summary>
              <p>{t("feeHint")}</p>
            </details>
          </div>
        </div>
        <div id="hc-gift-receipt" inert={!preview} aria-live="polite">
          <h3>{t("thanks")}</h3>
          <p>{t("sample")}</p>
          <dl>
            <div>
              <dt id="hc-gift-kind">{t(monthly ? "monthlyGift" : "onceGift")}</dt>
              <dd id="hc-gift-total">{money.format((cents + (coverFees ? fee : 0)) / 100)}</dd>
            </div>
            <div>
              <dt>{t("sponsor")}</dt>
              <dd>The Hack Foundation</dd>
            </div>
            <div>
              <dt>EIN</dt>
              <dd>81-2908499</dd>
            </div>
          </dl>
        </div>
        <button
          type="button"
          className="hcb-preview-gift"
          aria-controls="hc-gift-receipt"
          aria-expanded={preview}
          onClick={() => {
            if (preview || amountInput.current?.reportValidity()) setPreview(!preview);
          }}
        >
          {preview ? t("back") : t("continue")}
        </button>
      </div>
    </>
  );
}
