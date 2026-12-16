import { createTranslator, useLocale } from "next-intl";
import { useEffect, useRef } from "react";
import type { LandingCopy } from "./messages";
import { donationPlayback } from "./donationPlayback";

type Copy = LandingCopy["tour"];
const number = "•••• •••• •••• 4242";

function icon(name: string) {
  return (
    <svg aria-hidden="true" className={"gift-icon gift-icon-" + name}>
      <use href={"/fiscal-sponsorship/story/story-icons.svg#" + name} />
    </svg>
  );
}

// This is a read-only illustration. No form, input events, or payment requests.
export function DonationStory({ copy }: { copy: Copy }) {
  const locale = useLocale();
  const t = createTranslator({ locale, messages: copy });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => donationPlayback(root.current!), [locale]);
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
  });
  return (
    <div className="gift-story" ref={root}>
      <span className="gift-description">{copy.description}</span>
      <div className="gift-stage" aria-hidden="true">
        <div className="gift-form">
          <div className="gift-tabs">
            <span>{copy.once}</span>
            <span>{copy.monthly}</span>
          </div>
          <div className="gift-sheet">
            <div className="gift-name">
              {copy.name}
              <div className="gift-input">
                <span className="gift-text">Alex Example</span>
              </div>
            </div>
            <div className="gift-email">
              {copy.email}
              <small>{t("emailHint", { monthly: "no" })}</small>
              <div className="gift-input">
                <span className="gift-text">alex@example.org</span>
              </div>
            </div>
            <div className="gift-note">
              {copy.message}
              <small>{copy.note}</small>
              <div className="gift-input">
                <span className="gift-text">{copy.encouragement}</span>
              </div>
            </div>
            <div className="gift-amount">
              {copy.amount}
              <div>
                <b>$</b>
                <div className="gift-input">
                  <span className="gift-text">50.00</span>
                </div>
              </div>
            </div>
            <div className="gift-check">{copy.goods}</div>
            <div className="gift-check">
              <span className="gift-stack">
                <span className="gift-zero">{t("coverFees", { fee: money.format(0) })}</span>
                <span className="gift-fee">{t("coverFees", { fee: money.format(3.77) })}</span>
              </span>
            </div>
            <div className="gift-continue">{copy.continue}</div>
          </div>
        </div>
        <div className="gift-mail">
          <img src="/fiscal-sponsorship/story/icon.png" alt="" width="40" height="40" />
          <p>{copy.greeting}</p>
          <p>{copy.thankYou}</p>
          <p>{copy.tax}</p>
          <p>{copy.reply}</p>
          <p>
            {copy.regards}
            <br />
            {copy.team}
          </p>
          <div className="gift-footer">
            HCB | <u>hcb@hackclub.com</u> | <u>+1 (844) 237 2290</u>
            <p>{copy.footer}</p>
          </div>
        </div>
        <div className="gift-device">
          <div className="gift-reader">
            <span className="gift-signal">{icon("contactless-payment")}</span>
            {icon("point-of-sale")}
          </div>
          <div className="gift-handset">
            <div className="gift-top">
              {icon("chevron-back")}Reboot{icon("share-outline")}
            </div>
            <div className="gift-stack">
              <Account copy={copy} />
              <Card copy={copy} />
            </div>
          </div>
        </div>
      </div>
      <div className="gift-controls">
        <button
          type="button"
          data-toggle=""
          data-pause={copy.pause}
          data-play={copy.play}
          aria-label={copy.pause}
        >
          {icon("pause")}
          {icon("play")}
        </button>
        {[copy.formStep, copy.receiptStep, copy.balanceStep, copy.cardStep].map((label, i) => (
          <button type="button" key={label} data-step={i}>
            {label}
            <span>
              <span className="gift-progress" />
            </span>
          </button>
        ))}
        <button type="button" data-replay="" aria-label={copy.replay}>
          {icon("refresh")}
        </button>
      </div>
    </div>
  );
}

// Match hcb-mobile's Header, BalanceChart, ActionChip, SectionCard and Transaction.
// The sample history is plotted on the app’s zero-to-maximum scale.
const balances = [
  430, 430, 398, 610, 610, 570, 570, 785, 760, 745, 745, 730, 970, 970, 910, 910, 885, 1135, 1135,
  1080, 1080, 1230, 1230, 1200, 1200, 1246.5,
];
const line = balances
  .map((amount, i) => (i ? "L" : "M") + i * 14 + "," + (138 - (136 * amount) / 1246.5).toFixed(1))
  .join(" ");

function row(glyph: string, memo: string, amount: string, pending?: string) {
  return (
    <div className={amount.startsWith("-") ? "gift-row" : "gift-row gift-income"}>
      {icon(glyph)}
      {pending && <small>{pending}</small>}
      <span>{memo}</span>
      {amount}
    </div>
  );
}

function Account({ copy }: { copy: Copy }) {
  return (
    <div className="gift-account">
      <div className="gift-box gift-balance">
        <div>{copy.balance}</div>
        <div className="gift-stack">
          <span className="gift-before">$1,200.00</span>
          <span className="gift-after">$1,246.50</span>
        </div>
        <svg viewBox="0 0 350 140">
          <defs>
            <linearGradient id="gift-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#33d6a6" stopOpacity=".4" />
              <stop offset="1" stopColor="#33d6a6" stopOpacity=".05" />
            </linearGradient>
          </defs>
          <path d={line + " L350,140 L0,140 Z"} fill="url(#gift-fill)" />
          <path d={line} fill="none" stroke="#33d6a6" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="gift-chips">
        <span className="gift-box">
          {icon("briefcase")}
          {copy.checks}
        </span>
        <span className="gift-box">
          {icon("bank-circle")}
          {copy.numbers}
        </span>
        <span className="gift-box">
          {icon("support")}
          {copy.collect}
        </span>
      </div>
      <div className="gift-box">
        <div className="gift-recent">
          {copy.recent}
          <span>
            {copy.seeAll}
            {icon("chevron-forward")}
          </span>
        </div>
        <div className="gift-list">
          <div className="gift-ledger">
            <div className="gift-credit">
              {row("minus", copy.pendingFee, "-$3.50", copy.pending)}
              {row("support", copy.donation, "$50.00")}
            </div>
            {row("briefcase", copy.supplies, "-$30.00")}
            {row("support", copy.anonymous, "$150.00")}
            {row("briefcase", copy.venue, "-$55.00")}
            {row("support", copy.anonymous, "$250.00")}
          </div>
        </div>
      </div>
    </div>
  );
}

// hcb-mobile's virtual PaymentCard, CardDetails and CardTransactions.
// Spending happens through the device wallet. HCB shows the resulting charge.
function Card({ copy }: { copy: Copy }) {
  return (
    <div className="gift-spend">
      <div className="gift-plastic">
        {number}
        <div>
          Reboot <span>{copy.active}</span>
        </div>
      </div>
      <div className="gift-actions">
        <span className="gift-box">
          {icon("freeze")}
          {copy.freeze}
        </span>
        <span className="gift-box">
          {icon("fire")}
          {copy.burn}
        </span>
      </div>
      <div className="gift-box gift-details">
        <div className="gift-holder">
          <div>
            Reboot<small>{copy.virtual}</small>
          </div>
          <span>
            {icon("checkmark-circle")}
            {copy.active}
          </span>
        </div>
        <div>
          {copy.cardNumber}
          <span>{number}</span>
        </div>
        <div>
          {copy.expires}
          <span>••/••</span>
        </div>
        <div>
          CVC<span>•••</span>
        </div>
      </div>
      <div className="gift-history-label">{copy.history}</div>
      <div className="gift-list">
        <div className="gift-history">
          <div className="gift-purchase">{row("card", copy.print, "-$32.00")}</div>
          {row("card", "Office Depot", "-$30.00")}
          {row("card", "USPS", "-$55.00")}
        </div>
      </div>
    </div>
  );
}
