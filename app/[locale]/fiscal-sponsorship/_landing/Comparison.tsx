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
        <table
          aria-labelledby="hc-compare-title"
          aria-describedby="hc-startup-note hc-compare-note"
        >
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
                  <img src="/fiscal-sponsorship/hcb.svg" alt="" />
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
              <td>
                <span className="hcb-range">6 – 12</span> months{" "}
                <span className="hcb-qualifier">(IRS)</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Startup costs</th>
              <td>$0</td>
              <td>Varies</td>
              <td aria-describedby="hc-startup-note">
                <span className="hcb-range">$5k – $15k</span>{" "}
                <span className="hcb-qualifier">est.</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Fees or overhead</th>
              <td>7% flat</td>
              <td aria-describedby="hc-compare-note">
                <span className="hcb-range">8 – 15%</span> est.<small>Minimum may apply</small>
              </td>
              <td aria-describedby="hc-startup-note">
                <span className="hcb-range">20 – 30%</span>{" "}
                <span className="hcb-qualifier">est.</span>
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
                <a href="https://the.hackfoundation.org/" target="_blank" rel="noopener noreferrer">
                  5 clean years
                </a>
              </td>
              <td>Varies</td>
              <td>None yet</td>
            </tr>
            <tr>
              <th scope="row">Form 990 filings</th>
              <td>
                <a href="https://the.hackfoundation.org/" target="_blank" rel="noopener noreferrer">
                  Public
                </a>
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
        <p className="hcb-source" id="hc-startup-note">
          For a new nonprofit, we assume <span className="hcb-range">$5,000 – $15,000</span> in
          setup costs and <span className="hcb-range">20 – 30%</span> of what you raise for
          bookkeeping, audits, legal fees, and administration. Your costs may be lower if your team
          handles some of this work.
        </p>
        <p className="hcb-source" id="hc-compare-note">
          With Model A sponsorship, your project is part of the fiscal sponsor’s nonprofit. The
          sponsorship fee estimate combines a{" "}
          <a
            href="https://www.socialimpactcommons.org/s/2023-Fiscal-Sponsor-Field-Scan-Report_FIN.pdf#page=20"
            target="_blank"
            rel="noopener noreferrer"
          >
            2023 survey of fiscal sponsors
          </a>{" "}
          <span className="hcb-range">(8 – 12%)</span> and{" "}
          <a
            href="https://law.northeastern.edu/wp-content/uploads/2025/11/Nonprofit-QA-Resource-Fiscal-Sponsorships.pdf#page=2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Northeastern Law’s guide
          </a>{" "}
          <span className="hcb-range">(10 – 15%)</span>.
        </p>
      </div>
    </section>
  );
}
