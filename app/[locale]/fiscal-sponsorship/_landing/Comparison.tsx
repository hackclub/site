import { Tip } from "./Tip";
export function Comparison() {
  return (
    <section className="hcb-compare" id="comparison" aria-labelledby="hc-compare-title">
      <div className="hcb-wrap">
        <h2 id="hc-compare-title" className="hcb-title">
          How HCB compares.
        </h2>
        <p className="hcb-prose">
          On your first day with HCB, you can publish a donation page, issue team cards, and send a
          funder five years of audits from The Hack Foundation.
        </p>
        <table aria-labelledby="hc-compare-title">
          <colgroup>
            <col />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Getting started</th>
              <th scope="col">
                <span className="hcb-compare-brand">
                  <img src="/fiscal-sponsorship/landing/hcb.svg" alt="" />
                  HCB
                </span>
              </th>
              <th scope="col">Another fiscal sponsor</th>
              <th scope="col">New nonprofit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Time to accept grants</th>
              <td>Days</td>
              <td>
                <span className="hcb-range">4 – 8+</span> weeks
              </td>
              <td aria-label="About 6 months (IRS)">
                <Tip id="tip-comparison-wait" label="About 6 months (IRS)">
                  <strong>How long does IRS approval take?</strong>
                  <span>
                    The{" "}
                    <a href="https://www.irs.gov/charities-non-profits/charitable-organizations/wheres-my-application-for-tax-exempt-status">
                      IRS
                    </a>{" "}
                    decides 80% of Form 1023 applications within 191 days. If you qualify for Form
                    1023-EZ, it usually takes just a few weeks.
                  </span>
                </Tip>
              </td>
            </tr>
            <tr>
              <th scope="row">Startup costs</th>
              <td>$0</td>
              <td>Varies</td>
              <td aria-label="$1k–$6k est.">
                <Tip id="tip-comparison-setup" label="$1k–$6k est.">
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
              </td>
            </tr>
            <tr>
              <th scope="row">Fees or overhead</th>
              <td aria-label="7% flat">
                <Tip id="tip-comparison-hcb" label="7% flat">
                  <strong>What does the 7% cover?</strong> A flat 7% fee. No setup costs or monthly
                  minimums. Covers team cards, accounting, annual audits, Form 990s, and support.
                  International transfers and employer-of-record payroll are billed at cost.
                </Tip>
              </td>
              <td aria-label="8 – 15% est.">
                <Tip id="tip-comparison-sponsor" label="8 – 15% est.">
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
                </Tip>

                <small>Minimum may apply</small>
              </td>
              <td aria-label="Varies by size">
                <Tip id="tip-comparison-overhead" label="Varies by size">
                  <strong>What affects annual costs?</strong>
                  <span>
                    The low end assumes your team keeps its own books. The high end includes outside
                    accounting and an audit, which some funders require.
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
                    <a href="https://stripe.com/pricing">card processing</a> (typically 2.9% + 30¢).
                  </span>
                </Tip>
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                What your team gets
              </th>
            </tr>
            <tr>
              <th scope="row">Cards, dashboard &amp; donation pages</th>
              <td>
                <svg className="hcb-check" viewBox="0 0 24 24" role="img" aria-label="Included">
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>Varies</td>
              <td>Your software</td>
            </tr>
            <tr>
              <th scope="row">Bookkeeping &amp; tax filing</th>
              <td>
                <svg className="hcb-check" viewBox="0 0 24 24" role="img" aria-label="Included">
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>
                <svg className="hcb-check" viewBox="0 0 24 24" role="img" aria-label="Included">
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>Your team</td>
            </tr>
            <tr>
              <th scope="row">Payroll &amp; contractor payments</th>
              <td>
                <svg className="hcb-check" viewBox="0 0 24 24" role="img" aria-label="Included">
                  <use href="#hcb-check" />
                </svg>
              </td>
              <td>Varies</td>
              <td>Your team</td>
            </tr>
            <tr>
              <th scope="row">Who signs grant agreements?</th>
              <td>Fiscal sponsor</td>
              <td>Fiscal sponsor</td>
              <td>Your team</td>
            </tr>
          </tbody>
          <tbody>
            <tr className="hcb-group">
              <th scope="rowgroup" colSpan={4}>
                What funders can review
              </th>
            </tr>
            <tr>
              <th scope="row">Audit history</th>
              <td>
                <a href="https://the.hackfoundation.org/">5 clean years</a>
              </td>
              <td>Varies</td>
              <td>None yet</td>
            </tr>
            <tr>
              <th scope="row">Form 990 filings</th>
              <td>
                <a href="https://the.hackfoundation.org/">Public</a>
              </td>
              <td>Varies</td>
              <td>None yet</td>
            </tr>
            <tr>
              <th scope="row">Largest past grant</th>
              <td>$5M</td>
              <td>Varies</td>
              <td>None yet</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
