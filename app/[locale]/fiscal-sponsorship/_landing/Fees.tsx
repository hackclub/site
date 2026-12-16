"use client";
import { useState } from "react";
import { Tip } from "./Tip";
import { yearOneCosts } from "./estimate";
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
function range(amounts: number[]) {
  return [...new Set(amounts)].map(dollars.format).join(amounts[0] < 0 ? " to " : " – ");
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
  const kept = cost.map((value) => raised - value).reverse();
  const sponsor = plan === "sponsor";
  const unknown = sponsor && raised === 0;
  return (
    <dd>
      <span data-cost>{unknown ? "Varies" : range(cost)}</span>
      {!unknown && (
        <small data-kept className={kept[0] < 0 ? "is-caution" : undefined}>
          {kept[0] < 0 ? "Net " : "You keep "}
          {range(kept)}
        </small>
      )}
      {sponsor && (
        <small className={raised < 50000 ? "is-caution" : undefined}>
          {unknown ? "Minimum fees may apply even at $0." : "A minimum fee may apply."}
        </small>
      )}
    </dd>
  );
}

export function Fees() {
  const [raised, setRaised] = useState(100000);
  const costs = yearOneCosts(raised);
  return (
    <section id="fees" className="hcb-fees">
      <div className="hcb-wrap hcb-fee-grid">
        <div className="hcb-fee-intro">
          <h2 className="hcb-title">
            Keep more of <span>what you raise.</span>
          </h2>
          <p className="hcb-prose">
            A flat 7% fee. No setup costs or monthly minimums. Covers team cards, accounting, annual
            audits, Form 990s, and support.
          </p>
          <p className="hcb-notice">
            International transfers and employer-of-record payroll are billed at cost.
          </p>
          <a className="hcb-compare-link" href="#comparison">
            Compare all three options
            <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#hcb-arrow-down" />
            </svg>
          </a>
        </div>
        <fieldset className="card hcb-calculator" aria-labelledby="hc-cost-title">
          <div className="hcb-amount">
            <label htmlFor="hc-budget">If you raise</label>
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
          <fieldset className="hcb-presets" aria-label="Budget presets">
            {[50000, 100000, 250000, 500000, 1000000].map((value) => (
              <button
                key={value}
                type="button"
                className="btn"
                aria-pressed={raised === value}
                onClick={() => setRaised(value)}
              >
                {value === 1000000 ? "$1M" : "$" + value / 1000 + "k"}
              </button>
            ))}
          </fieldset>
          <h3 id="hc-cost-title">Year-one cost</h3>
          <dl className="hcb-costs" aria-live="polite" aria-atomic="true">
            <div data-plan="hcb">
              <dt>
                <span>HCB</span>
                <small>
                  <Tip id="tip-hcb" label="7% flat">
                    <strong>What does the 7% cover?</strong> A flat 7% fee. No setup costs or
                    monthly minimums. Covers team cards, accounting, annual audits, Form 990s, and
                    support. International transfers and employer-of-record payroll are billed at
                    cost.
                  </Tip>
                  · $0 setup
                </small>
              </dt>
              <Balance plan="hcb" raised={raised} cost={costs.hcb} />
            </div>
            <div data-plan="sponsor">
              <dt>
                <span>Another fiscal sponsor</span>
                <small>
                  <Tip id="tip-sponsor" label="8 – 15% fee">
                    <strong>How we estimate fiscal sponsor fees</strong>
                    <span>
                      With Model A sponsorship, your project is part of the fiscal sponsor’s
                      nonprofit. The sponsorship fee estimate combines a{" "}
                      <a href="https://www.socialimpactcommons.org/s/2023-Fiscal-Sponsor-Field-Scan-Report_FIN.pdf#page=20">
                        2023 survey of fiscal sponsors
                      </a>
                      <span className="hcb-range">(8 – 12%)</span> and{" "}
                      <a href="https://law.northeastern.edu/wp-content/uploads/2025/11/Nonprofit-QA-Resource-Fiscal-Sponsorships.pdf#page=2">
                        Northeastern Law’s guide
                      </a>
                      <span className="hcb-range">(10 – 15%)</span>.
                    </span>{" "}
                    Some fiscal sponsors charge a minimum annual fee even if you raise nothing.
                  </Tip>{" "}
                  est.
                </small>
              </dt>
              <Balance plan="sponsor" raised={raised} cost={costs.sponsor} />
            </div>
            <div data-plan="nonprofit">
              <dt>
                <span>New 501(c)(3)</span>
                <small>
                  <Tip id="tip-setup" label="Setup">
                    <strong>What does it cost to get started?</strong>
                    <span>
                      The{" "}
                      <a href="https://www.irs.gov/charities-non-profits/form-1023-and-1023-ez-amount-of-user-fee">
                        IRS charges
                      </a>{" "}
                      $600 for Form 1023 or $275 for Form 1023-EZ. Add state incorporation fees and
                      about $1,250–$5,000 if you hire an attorney.
                    </span>
                  </Tip>
                  +
                  <Tip id="tip-overhead" label="annual costs">
                    <strong>What affects annual costs?</strong>
                    <span>
                      The low end assumes your team keeps its own books. The high end includes
                      outside accounting and an audit, which some funders require.
                    </span>
                    <span>
                      <a href="https://www.jitasagroup.com/services-quote-request/small-nonprofit/">
                        Bookkeeping
                      </a>{" "}
                      starts around $5,700 a year. Median premiums for{" "}
                      <a href="https://www.insureon.com/nonprofit-business-insurance/cost">
                        general liability and D&amp;O insurance
                      </a>{" "}
                      total about $1,300 a year.
                    </span>
                    <span>
                      Budget for Form 990 preparation, state charity registration and any CPA review
                      or audit a state or funder requires. HCB’s 7% includes{" "}
                      <a href="https://stripe.com/pricing">card processing</a> (typically 2.9% +
                      30¢).
                    </span>
                  </Tip>
                </small>
              </dt>
              <Balance plan="nonprofit" raised={raised} cost={costs.nonprofit} />
            </div>
          </dl>
          <p className="hcb-fine" hidden={raised >= 50000}>
            Nonprofit estimates include $1,000–$6,000 in startup costs even if you raise nothing.
            Sponsor estimates exclude any minimum fee.
          </p>
        </fieldset>
      </div>
    </section>
  );
}
