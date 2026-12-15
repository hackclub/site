"use client";
import { useState, type CSSProperties } from "react";
import { estimate } from "./estimate";
import { Tip } from "./Tip";
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = (amount: number) => (amount < 0 ? "−" : "") + dollars.format(Math.abs(amount));
function Amount({ value }: { value: number }) {
  return value < 0 ? <span className="is-neg">{money(value)}</span> : money(value);
}
function AmountRange({ values: [low, high] }: { values: readonly [number, number] }) {
  if (low === high) return <Amount value={low} />;
  return (
    <>
      <Amount value={low} />
      {low < 0 ? " to " : " – "}
      <Amount value={high} />
    </>
  );
}

export function Fees() {
  const [raised, setRaised] = useState(100000);
  const result = estimate(raised);
  const minimum = raised === 0 ? "A minimum fee may apply even at $0." : "A minimum fee may apply.";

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
            International transfers and employer-of-record payroll are billed at cost. Outgoing
            wires under $500 cost $25.
          </p>
          <a className="hcb-compare-link" href="#comparison">
            Compare all three options
            <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#hcb-arrow-down" />
            </svg>
          </a>
        </div>
        <fieldset className="hcb-calculator" aria-labelledby="hc-kept-title">
          <div className="hcb-amount">
            <label htmlFor="hc-budget">You raise</label>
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
          <fieldset className="hcb-presets" aria-label="Budget presets">
            {[50000, 100000, 250000, 500000, 1000000].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === raised}
                onClick={() => setRaised(value)}
              >
                {value === 1000000 ? "$1M" : "$" + value / 1000 + "k"}
              </button>
            ))}
          </fieldset>
          <h3 id="hc-kept-title">Estimated funds kept in year one</h3>
          <dl className="hcb-kept">
            <div className="is-hcb">
              <dt>
                HCB<small>7% flat, $0 setup</small>
              </dt>
              <dd id="hc-net">{money(result.hcb)}</dd>
            </div>
            <div>
              <dt>
                Another fiscal sponsor
                <small>
                  <Tip id="tip-sponsor" label="8 – 15% fee">
                    <strong>How we estimate fiscal sponsor fees</strong>We use the ranges from
                    Social Impact Commons (8 – 12%) and Northeastern Law (10 – 15%). Some fiscal
                    sponsors charge a minimum annual fee even if you raise nothing.
                  </Tip>{" "}
                  est.
                </small>
              </dt>
              <dd>
                <span id="hc-other">
                  <AmountRange values={result.other} />
                </span>
                <small id="hc-minimum" className={raised === 0 ? "is-caution" : undefined}>
                  {minimum}
                </small>
              </dd>
            </div>
            <div>
              <dt>
                New 501(c)(3)
                <small>
                  <Tip id="tip-setup" label="$5k – $15k setup">
                    <strong>What’s in the $5k – $15k setup estimate?</strong>It includes
                    incorporation, bylaws, IRS filing fees, legal help, initial accounting,
                    insurance, and state charity registrations.
                  </Tip>{" "}
                  +{" "}
                  <Tip id="tip-overhead" label="20 – 30% overhead">
                    <strong>What counts as overhead?</strong>The 20 – 30% estimate covers audits,
                    tax filings, bookkeeping, payroll, banking, insurance, and the time your team
                    spends on administration.
                  </Tip>{" "}
                  est. · <span className="hcb-nowrap">6 – 12 mo. wait</span>
                </small>
              </dt>
              <dd id="hc-new">
                <AmountRange values={result.nonprofit} />
              </dd>
            </div>
          </dl>
          <p className="hcb-fine">
            At <span id="hc-example">{money(raised)}</span> raised, HCB’s fee is{" "}
            <span id="hc-fee">{money(result.fee)}</span> before any wire or payroll charges. The
            estimate for another fiscal sponsor excludes minimum fees. Negative amounts show costs
            beyond what you raise.
          </p>
          <output className="hc-sr" aria-atomic="true">
            For {money(raised)} raised, HCB leaves {money(result.hcb)}. Another fiscal sponsor
            leaves <AmountRange values={result.other} />. {minimum} A new nonprofit leaves{" "}
            <AmountRange values={result.nonprofit} />.
          </output>
        </fieldset>
      </div>
    </section>
  );
}
