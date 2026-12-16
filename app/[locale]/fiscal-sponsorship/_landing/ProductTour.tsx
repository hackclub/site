"use client";
import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { useState } from "react";
import { useDollars } from "./useDollars";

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
  const t = createTranslator({ locale: useLocale(), messages: copy });
  const money = useDollars();
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState(50);
  const [preview, setPreview] = useState(false);
  return (
    <>
      <img
        className="hcb-gift-cover"
        src="/fiscal-sponsorship/reboot-bg.webp"
        alt={t("coverAlt")}
      />
      <div className="hcb-gift-body">
        <div id="hc-gift-options" inert={preview}>
          <h3>{t("support")}</h3>
          <p>{t.rich("giftBody", { em: (chunks) => <em>{chunks}</em> })}</p>
          <fieldset className="hcb-frequency" aria-label={t("frequency")}>
            {(["once", "monthly"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={frequency === choice}
                onClick={() => setFrequency(choice)}
              >
                {t(choice)}
              </button>
            ))}
          </fieldset>
          <fieldset className="hcb-gifts" aria-label={t("amount")}>
            {[10, 25, 50, 100].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={amount === value}
                onClick={() => setAmount(value)}
              >
                {money(value)}
              </button>
            ))}
          </fieldset>
        </div>
        <div id="hc-gift-receipt" inert={!preview} aria-live="polite">
          <h3>{t("thanks")}</h3>
          <p>{t("sample")}</p>
          <dl>
            <div>
              <dt id="hc-gift-kind">{t(frequency === "once" ? "onceGift" : "monthlyGift")}</dt>
              <dd id="hc-gift-total">{money(amount)}</dd>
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
          onClick={() => setPreview(!preview)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21S2 14 2 8.5C2 3 8 1.2 12 6.3 16 1.2 22 3 22 8.5 22 14 12 21 12 21Z" />
          </svg>
          <span>{preview ? t("back") : t("preview")}</span>
        </button>
      </div>
    </>
  );
}
