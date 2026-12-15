import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "./Hero";
import { ProductTour } from "./ProductTour";
import { Fees } from "./Fees";
import { Comparison } from "./Comparison";
import "./landing.css";
export function LandingPage() {
  return (
    <>
      <div className="hcb-landing">
        <Navbar />
        <nav className="hcb-subnav" aria-label="HCB sections">
          <div className="hcb-subnav-in">
            <a className="hcb-sub-brand" href="#apply">
              <img src="/fiscal-sponsorship/hcb.svg" alt="" />
              <span className="hcb-sub-word">HCB</span>
              <span className="hcb-sub-crumb">Fiscal sponsorship</span>
            </a>
            <div className="hcb-sub-links">
              <a href="#how-it-works">How it works</a>
              <a href="#organizations">Projects</a>
              <a href="#fees">Pricing</a>
              <a href="#comparison">Compare</a>
              <a
                href="https://hcb.hackclub.com/for/funders"
                target="_blank"
                rel="noopener noreferrer"
              >
                For funders
                <svg className="hcb-sub-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3.25 12.75l9.5-9.5m-8.5 0h8.5v8.5"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </a>
              <a
                className="is-ai"
                href="https://hcb.hackclub.com/for/ai-safety"
                target="_blank"
                rel="noopener noreferrer"
              >
                For AI safety
                <svg className="hcb-sub-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3.25 12.75l9.5-9.5m-8.5 0h8.5v8.5"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </a>
            </div>
            <div className="hcb-sub-end">
              <a
                className="hcb-sub-mob-ai"
                href="https://hcb.hackclub.com/for/ai-safety"
                target="_blank"
                rel="noopener noreferrer"
              >
                AI safety
                <svg className="hcb-sub-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3.25 12.75l9.5-9.5m-8.5 0h8.5v8.5"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </a>
              <a
                className="hcb-sub-apply"
                href="https://hcb.hackclub.com/applications/new"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply
              </a>
              <a
                className="hcb-sub-signin"
                href="https://hcb.hackclub.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign in
                <svg className="hcb-sub-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M3.25 12.75l9.5-9.5m-8.5 0h8.5v8.5"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </a>
            </div>
          </div>
        </nav>
        <main id="main" tabIndex={-1}>
          <div id="hcb-landing-content">
            <article aria-label="HCB fiscal sponsorship">
              <svg
                width="0"
                height="0"
                style={{ position: "absolute" }}
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <symbol id="hcb-er" viewBox="0 0 16 16">
                    <path
                      d="M3.25 12.75l9.5-9.5m-8.5 0h8.5v8.5"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </symbol>
                  <symbol id="hcb-rt" viewBox="0 0 16 16">
                    <path
                      d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </symbol>
                  <symbol id="hcb-arrow-down" viewBox="0 0 24 24">
                    <path
                      d="M12 3v17m-7.5-7.4 7.5 7.5 7.5-7.5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.4"
                      fill="none"
                    />
                  </symbol>
                  <symbol id="hcb-check" viewBox="0 0 24 24">
                    <rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor" />
                    <path
                      d="m6.5 12 3.7 3.8L17.6 8"
                      fill="none"
                      stroke="var(--hcb-white)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </symbol>
                </defs>
              </svg>
              <Hero />
              <ProductTour />
              <Projects />
              <Fees />
              <Comparison />
              <Questions />
              <About />
            </article>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

function Projects() {
  return (
    <section className="hcb-projects" id="organizations">
      <div className="hcb-wrap">
        <div className="hcb-project-head">
          <div>
            <h2 className="hcb-title">Funded on HCB.</h2>
            <p className="hcb-prose">
              Projects on HCB raise over $40 million a year, with single grants as large as $5
              million.
            </p>
          </div>
          <a
            className="hcb-foot-link hcb-directory"
            href="/fiscal-sponsorship/directory"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse all projects
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </a>
        </div>
        <div className="hcb-grid">
          <a
            className="hcb-tile"
            href="https://hcb.hackclub.com/reboot"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/reboot-bg.webp"
                alt="Printed copies of Kernel magazine"
              />
            </div>
            <div>
              <span className="hcb-badge">$400K+ raised on HCB</span>
              <h3 className="hcb-tile-name">
                Reboot
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                Backed by Ford Foundation and Omidyar Network. Writers and technologists publishing{" "}
                <i>Kernel</i> magazine.
              </p>
            </div>
          </a>
          <a
            className="hcb-tile"
            href="https://hcb.hackclub.com/ai-security-forum"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/ai-security-forum-bg.webp"
                alt="A panel at the DC AI Security Forum"
                loading="lazy"
              />
            </div>
            <div>
              <span className="hcb-badge">Foundation-funded</span>
              <h3 className="hcb-tile-name">
                AI Security Forum
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                Researchers and security experts convene to protect advanced AI models.
              </p>
            </div>
          </a>
          <a
            className="hcb-tile"
            href="https://hcb.hackclub.com/green-mountain-robotics"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/green-mountain-robotics-bg.webp"
                alt="Team 9101’s robot on the field"
                loading="lazy"
              />
            </div>
            <div>
              <span className="hcb-badge">Grant &amp; donor funded</span>
              <h3 className="hcb-tile-name">
                Green Mountain Robotics
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">
                Vermont high school students raise community grants and build robots for FIRST
                competitions.
              </p>
            </div>
          </a>
        </div>
        <div className="hcb-quotes">
          <figure className="hcb-quote">
            <blockquote>
              “HCB’s platform has made it possible to scale Reboot’s team and operations in a way
              that would be otherwise impossible. The platform is extremely transparent and easy to
              use; and the team is incredibly kind and responsive.”
            </blockquote>
            <figcaption>
              <img alt="" src="/fiscal-sponsorship/quotes/jasmine-sun.webp" />
              <div>
                <strong>Jasmine Sun</strong>
                <span className="hcb-raised">$400K+ raised on HCB</span>Co-founder of{" "}
                <a href="https://joinreboot.org/" target="_blank" rel="noopener noreferrer">
                  Reboot
                </a>{" "}
                <span>(Ford, Omidyar)</span>
              </div>
            </figcaption>
          </figure>
          <figure className="hcb-quote">
            <blockquote>
              “HCB has been an excellent fiscal sponsor that we now routinely suggest to others.
              Their platform, and especially their amazingly, weirdly speedy team, has made our work
              a breeze.”
            </blockquote>
            <figcaption>
              <img
                alt=""
                src="/fiscal-sponsorship/quotes/richard-littauer.webp"
                width="256"
                height="256"
              />
              <div>
                <strong>Richard Littauer</strong>
                <span className="hcb-raised">$1.1M+ raised on HCB</span>Co-organizer of{" "}
                <a href="https://curioss.org/" target="_blank" rel="noopener noreferrer">
                  CURIOSS
                </a>{" "}
                <span>(Alfred P. Sloan Foundation)</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="hcb-questions" id="questions">
      <div className="hcb-wrap hcb-enquiries">
        <div>
          <h2 className="hcb-title">Questions?</h2>
          <p className="hcb-prose hcb-contacts">
            Talk to our team on weekdays.
            <br /> <a href="mailto:hcb@hackclub.com">hcb@hackclub.com</a>
            <br /> <a href="tel:+18442372290">+1 (844) 237-2290</a>
          </p>
          <p className="hcb-prose hcb-contacts">
            <a
              className="hcb-foot-link"
              target="_blank"
              rel="noopener noreferrer"
              href="https://hcb.hackclub.com/for/ai-safety"
            >
              HCB for AI safety teams
              <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                <use href="#hcb-er" />
              </svg>
            </a>
          </p>
        </div>
        <div className="hcb-faq">
          <details id="hc-fit">
            <summary>Who can apply?</summary>
            <div className="hcb-acc-body">
              <p>
                Your charitable project only needs to meet <strong>one</strong> of these criteria.
              </p>
              <ul>
                <li>
                  Your annual budget is <strong>$50,000 or more</strong>.
                </li>
                <li>
                  A <strong>partner funder</strong> introduced you to HCB.
                </li>
                <li>
                  Teens or college students lead your project, or it serves young people. You can
                  apply <strong>at any budget</strong>.
                </li>
              </ul>
              <p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://hcb.hackclub.com/applications/new"
                >
                  See the application
                </a>
              </p>
            </div>
          </details>
          <details>
            <summary>Do we need our own nonprofit?</summary>
            <div className="hcb-acc-body">
              <p>
                No. Your project becomes part of The Hack Foundation, a 501(c)(3) nonprofit. This
                arrangement is called Model A fiscal sponsorship. You lead the project, and we
                handle bookkeeping and report its finances on our annual Form 990.
              </p>
            </div>
          </details>
          <details>
            <summary>Does HCB give out grants?</summary>
            <div className="hcb-acc-body">
              <p>
                No. You find the funders and apply for grants. As your fiscal sponsor, The Hack
                Foundation signs grant agreements and receives the funds on your project’s behalf.
              </p>
            </div>
          </details>
          <details>
            <summary>What if our funder is ready to pay?</summary>
            <div className="hcb-acc-body">
              <p>
                Email <a href="mailto:hcb@hackclub.com">hcb@hackclub.com</a> with the funder’s name,
                grant amount, and payment timeline. If you have a draft agreement, include it so we
                can review the terms and coordinate payment with your funder.
              </p>
            </div>
          </details>
          <details>
            <summary>Can our funder review your finances?</summary>
            <div className="hcb-acc-body">
              <p>
                Yes. Share The Hack Foundation’s{" "}
                <a href="https://the.hackfoundation.org/" target="_blank" rel="noopener noreferrer">
                  five consecutive clean audits and Form 990s
                </a>
                , or send your grantmaker our{" "}
                <a
                  href="https://hcb.hackclub.com/for/funders"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  guide for funders
                </a>
                .
              </p>
            </div>
          </details>
          <details>
            <summary>Who decides how we spend the money?</summary>
            <div className="hcb-acc-body">
              <p>
                You set the budget and decide what your project needs. The Hack Foundation checks
                that expenses support your charitable mission and follow the terms of each grant.
              </p>
            </div>
          </details>
          <details>
            <summary>Can we make our spending public?</summary>
            <div className="hcb-acc-body">
              <p>
                Yes. Turn on Transparency Mode to publish a live ledger donors and funders can
                inspect anytime. See{" "}
                <a href="https://hcb.hackclub.com/reboot" target="_blank" rel="noopener noreferrer">
                  Reboot’s public ledger
                </a>
                , or build custom tools with the{" "}
                <a
                  href="https://hcb.hackclub.com/docs/api/v3"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  HCB API
                </a>
                .
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section className="hcb-about">
        <div className="hcb-wrap">
          <div className="hcb-about-inner">
            <div className="hcb-paperpic hcb-taped hcb-image-story">
              <img
                src="/assets/hero_photo9.webp"
                alt="Teenagers gathered around a long worktable at a Hack Club event"
              />
              <svg className="hcb-tag" aria-hidden="true" viewBox="0 0 155 59">
                <rect
                  x="2"
                  y="2"
                  width="151"
                  height="55"
                  rx="27.5"
                  fill="light-dark(#2a54dd,#34363b)"
                  stroke="#fff"
                  strokeWidth="4"
                />
                <path
                  d="M27 21 18 29l9 8m16-16 9 8-9 8M38 17l-7 24"
                  stroke="#fff"
                  fill="none"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="60"
                  y="35"
                  style={{ font: "700 15px var(--font-phantom)", letterSpacing: "-.45px" }}
                  fill="white"
                >
                  Open source
                </text>
              </svg>
            </div>
            <div className="hcb-summary">
              <h2 className="hcb-title">Run by The Hack Foundation.</h2>
              <p className="hcb-prose">
                HCB is operated by The Hack Foundation (EIN 81-2908499), a 501(c)(3) public charity
                with five consecutive clean CPA audits.
              </p>
              <p className="hcb-prose">
                Started at Hack Club in 2018, the same open-source platform now powers
                multi-million-dollar research groups, publications, and student teams.
              </p>
              <div className="hcb-About-actions">
                <a className="hcb-foot-link" href="/" target="_blank" rel="noopener noreferrer">
                  Meet Hack Club
                  <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                    <use href="#hcb-er" />
                  </svg>
                </a>
                <a
                  className="hcb-foot-link"
                  href="https://github.com/hackclub/hcb"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  HCB on GitHub
                  <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                    <use href="#hcb-er" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="hcb-closing" aria-label="Apply for fiscal sponsorship">
        <div className="hcb-wrap">
          <div className="hcb-closing-inner">
            <h2 className="hcb-title">
              <span>Apply before your</span> <span>next grant deadline.</span>
            </h2>
            <p className="hcb-prose hcb-closing-sub">
              Tell us what you’re building and who’s funding it. We’ll help you get ready to accept
              grants.
            </p>
            <div className="hcb-closing-actions">
              <a
                className="hcb-btn"
                href="https://hcb.hackclub.com/applications/new"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply now
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-rt" />
                </svg>
              </a>
              <a
                className="hcb-closing-sec"
                href="https://hcb.hackclub.com/for/ai-safety"
                target="_blank"
                rel="noopener noreferrer"
              >
                For AI safety
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </div>
            <nav className="hcb-closing-links" aria-label="More from HCB">
              <a
                href="https://hcb.hackclub.com/for/funders"
                target="_blank"
                rel="noopener noreferrer"
              >
                For funders
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a href="/fiscal-sponsorship/open-source" target="_blank" rel="noopener noreferrer">
                Open source
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a
                href="https://hcb.hackclub.com/docs/api/v3"
                target="_blank"
                rel="noopener noreferrer"
              >
                HCB API
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a href="https://hcb.hackclub.com/" target="_blank" rel="noopener noreferrer">
                Sign in
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </nav>
            <p className="hcb-closing-legal">
              HCB Visa® Commercial cards are powered by Stripe and issued by Celtic Bank.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
