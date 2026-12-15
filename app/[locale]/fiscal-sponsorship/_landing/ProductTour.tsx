"use client";
import { useState } from "react";
const features = [
  {
    id: "donations",
    title: "Receive grants and donations",
    caption: "Sample donation to Reboot",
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
    body: "Share a donation page to fund a community workshop or the next issue of your magazine. Supporters can give once or monthly, and HCB emails each donor a receipt with your thank-you note. We also sign grant agreements and accept wire transfers and gifts from donor-advised funds.",
  },
  {
    id: "cards",
    title: "Issue team cards",
    caption: "Team cards in HCB",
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
    body: "Give teammates physical Visa cards for workshop supplies or virtual cards for software subscriptions so they don’t have to pay out of pocket. Set a spending limit for each person. Teammates can reply to a purchase notification with a photo of the receipt.",
  },
  {
    id: "reimbursements",
    title: "Pay people",
    caption: "Expense reimbursements",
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
    body: "When a volunteer pays for a flight or hotel, send them a reimbursement link. They upload receipts and enter their payment details. Once you approve the expenses, HCB pays them back. You can also pay international contractors and run payroll for US employees.",
  },
] as const;
export function ProductTour() {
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
        <h2 className="hcb-title">What HCB handles for you.</h2>
        <div className="hcb-columns">
          <div>
            <p className="hcb-prose">
              Your project operates under The Hack Foundation’s 501(c)(3). You decide how to spend
              your budget. We handle the bookkeeping, tax filings, and paperwork your funders need.
            </p>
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
                      {feature.title}
                    </button>
                    <div
                      className="hcb-choice-panel"
                      id={panelId}
                      data-open={open}
                      aria-hidden={!open}
                    >
                      <div className="hcb-choice-inner">
                        <p>{feature.body}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <figure className="hcb-demo" data-show={active.id} aria-label="HCB product tour">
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
                  alt="Team members and their physical and virtual HCB cards"
                />
              </div>
              <div {...windowProps("donations")}>
                <SampleGift />
              </div>
              <div {...windowProps("reimbursements")}>
                <img
                  src="/fiscal-sponsorship/destination-imagination/screenshots/reimbursements.4e516fff.webp"
                  alt="Travel expenses to reimburse, with dates, amounts, and receipts"
                />
              </div>
            </figure>
            <div className="hcb-mini-foot">
              <span aria-live="polite" id="hc-demo-caption">
                {active.caption}
              </span>
              <a
                className="hcb-foot-link"
                href="https://hcb.hackclub.com/reboot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reboot’s public books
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
function SampleGift() {
  const [frequency, setFrequency] = useState("One-time");
  const [amount, setAmount] = useState(50);
  const [preview, setPreview] = useState(false);
  return (
    <>
      {" "}
      <img
        className="hcb-gift-cover"
        src="/fiscal-sponsorship/reboot-bg.webp"
        alt="Colorful covers of Reboot’s Kernel magazine"
      />
      <div className="hcb-gift-body">
        <div id="hc-gift-options" inert={preview}>
          <h3>Support Reboot</h3>
          <p>
            Help writers and artists publish the next issue of <em>Kernel</em>.
          </p>
          <fieldset className="hcb-frequency" aria-label="Sample gift frequency">
            {["One-time", "Monthly"].map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={frequency === choice}
                onClick={() => setFrequency(choice)}
              >
                {choice}
              </button>
            ))}
          </fieldset>
          <fieldset className="hcb-gifts" aria-label="Sample gift amount">
            {[10, 25, 50, 100].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={amount === value}
                onClick={() => setAmount(value)}
              >
                {"$"}
                {value}
              </button>
            ))}
          </fieldset>
        </div>
        <div id="hc-gift-receipt" inert={!preview} aria-live="polite">
          <h3>Thanks for supporting Reboot!</h3>
          <p>Sample receipt · No payment was made</p>
          <dl>
            <div>
              <dt id="hc-gift-kind">{frequency} gift</dt>
              <dd id="hc-gift-total">
                {"$"}
                {amount}
              </dd>
            </div>
            <div>
              <dt>Fiscal sponsor</dt>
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
          <span>{preview ? "Back to sample gift" : "Preview receipt"}</span>
        </button>
      </div>
    </>
  );
}
