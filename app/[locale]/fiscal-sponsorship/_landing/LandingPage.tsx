import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "./Hero";
import { SectionNav } from "./SectionNav";
import { ProductTour } from "./ProductTour";
import { Fees } from "./Fees";
import { Comparison } from "./Comparison";
import "./landing.css";
export function LandingPage({ messages }: { messages: LandingCopy }) {
  const t = createTranslator({ locale: useLocale(), messages: messages.nav });
  return (
    <>
      <div className="hcb-landing">
        <Navbar />
        <SectionNav label={t("sections")}>
          <div className="hcb-subnav-in">
            <a className="hcb-sub-brand" href="#apply">
              <img src="/fiscal-sponsorship/hcb.svg" alt="" />
              <span className="hcb-sub-word">HCB</span>
              <span className="hcb-sub-crumb">{t("crumb")}</span>
            </a>
            <div className="hcb-sub-links">
              <a href="#how-it-works">{t("how")}</a>
              <a href="#organizations">{t("projects")}</a>
              <a href="#fees">{t("pricing")}</a>
              <a href="#comparison">{t("compare")}</a>
              <a
                href="https://hcb.hackclub.com/for/funders"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("funders")}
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
                {t("ai")}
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
                {t("aiShort")}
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
                {t("apply")}
              </a>
              <a
                className="hcb-sub-signin"
                href="https://hcb.hackclub.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("signIn")}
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
        </SectionNav>
        <main id="main" tabIndex={-1}>
          <div id="hcb-landing-content">
            <article aria-label={t("label")}>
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
              <Hero copy={messages.hero} />
              <ProductTour copy={messages.tour} />
              <Projects copy={messages.projects} />
              <Fees copy={messages.fees} />
              <Comparison copy={messages.comparison} fees={messages.fees} />
              <Questions copy={messages.questions} />
              <About copy={messages.about} />
            </article>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

function Projects({ copy }: { copy: LandingCopy["projects"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  return (
    <section className="hcb-projects" id="organizations">
      <div className="hcb-wrap">
        <div className="hcb-project-head">
          <div>
            <h2 className="hcb-title">{t("title")}</h2>
            <p className="hcb-prose">{t("intro")}</p>
          </div>
          <a
            className="hcb-foot-link hcb-directory"
            href="/fiscal-sponsorship/directory"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("browse")}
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
              <img src="/fiscal-sponsorship/reboot-bg.webp" alt={t("coverAlt")} />
            </div>
            <div>
              <span className="hcb-badge">{t("raised")}</span>
              <h3 className="hcb-tile-name">
                Reboot
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t.rich("reboot", { i: (chunks) => <i>{chunks}</i> })}</p>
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
                alt={t("panelAlt")}
                loading="lazy"
              />
            </div>
            <div>
              <span className="hcb-badge">{t("foundation")}</span>
              <h3 className="hcb-tile-name">
                AI Security Forum
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t("forum")}</p>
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
                alt={t("robotAlt")}
                loading="lazy"
              />
            </div>
            <div>
              <span className="hcb-badge">{t("donors")}</span>
              <h3 className="hcb-tile-name">
                Green Mountain Robotics
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t("robotics")}</p>
            </div>
          </a>
        </div>
        <div className="hcb-quotes">
          <figure className="hcb-quote">
            <blockquote>{t("jasmine")}</blockquote>
            <figcaption>
              <img alt="" src="/fiscal-sponsorship/quotes/jasmine-sun.webp" />
              <div>
                <strong>Jasmine Sun</strong>
                <span className="hcb-raised">{t("raised")}</span>
                {t.rich("founder", {
                  project: (chunks) => (
                    <a href="https://joinreboot.org/" target="_blank" rel="noopener noreferrer">
                      {chunks}
                    </a>
                  ),
                })}{" "}
                <span>(Ford, Omidyar)</span>
              </div>
            </figcaption>
          </figure>
          <figure className="hcb-quote">
            <blockquote>{t("richard")}</blockquote>
            <figcaption>
              <img
                alt=""
                src="/fiscal-sponsorship/quotes/richard-littauer.webp"
                width="256"
                height="256"
              />
              <div>
                <strong>Richard Littauer</strong>
                <span className="hcb-raised">{t("curiossRaised")}</span>
                {t.rich("organizer", {
                  project: (chunks) => (
                    <a href="https://curioss.org/" target="_blank" rel="noopener noreferrer">
                      {chunks}
                    </a>
                  ),
                })}{" "}
                <span>(Alfred P. Sloan Foundation)</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Questions({ copy }: { copy: LandingCopy["questions"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  return (
    <section className="hcb-questions" id="questions">
      <div className="hcb-wrap hcb-enquiries">
        <div>
          <h2 className="hcb-title">{t("title")}</h2>
          <p className="hcb-prose hcb-contacts">
            {t("contact")}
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
              {t("ai")}
              <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                <use href="#hcb-er" />
              </svg>
            </a>
          </p>
        </div>
        <div className="hcb-faq">
          <details id="who-can-apply">
            <summary>{t("who")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("criteria", { strong: (chunks) => <strong>{chunks}</strong> })}</p>
              <ul>
                <li>{t.rich("budget", { strong: (chunks) => <strong>{chunks}</strong> })}</li>
                <li>{t.rich("intro", { strong: (chunks) => <strong>{chunks}</strong> })}</li>
                <li>{t.rich("youth", { strong: (chunks) => <strong>{chunks}</strong> })}</li>
              </ul>
              <p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://hcb.hackclub.com/applications/new"
                >
                  {t("application")}
                </a>
              </p>
            </div>
          </details>
          <details>
            <summary>{t("nonprofit")}</summary>
            <div className="hcb-acc-body">
              <p>{t("nonprofitBody")}</p>
            </div>
          </details>
          <details>
            <summary>{t("grants")}</summary>
            <div className="hcb-acc-body">
              <p>{t("grantsBody")}</p>
            </div>
          </details>
          <details>
            <summary>{t("ready")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich("readyBody", {
                  email: (chunks) => <a href="mailto:hcb@hackclub.com">{chunks}</a>,
                })}
              </p>
            </div>
          </details>
          <details>
            <summary>{t("review")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich("reviewBody", {
                  audits: (chunks) => (
                    <a
                      href="https://the.hackfoundation.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </a>
                  ),
                  guide: (chunks) => (
                    <a
                      href="https://hcb.hackclub.com/for/funders"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            </div>
          </details>
          <details>
            <summary>{t("spend")}</summary>
            <div className="hcb-acc-body">
              <p>{t("spendBody")}</p>
            </div>
          </details>
          <details>
            <summary>{t("public")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich("publicBody", {
                  ledger: (chunks) => (
                    <a
                      href="https://hcb.hackclub.com/reboot"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </a>
                  ),
                  api: (chunks) => (
                    <a
                      href="https://hcb.hackclub.com/docs/api/v3"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function About({ copy }: { copy: LandingCopy["about"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  return (
    <>
      <section className="hcb-about">
        <div className="hcb-wrap">
          <div className="hcb-about-inner">
            <div className="hcb-paperpic hcb-taped hcb-image-story">
              <img src="/assets/hero_photo9.webp" alt={t("photoAlt")} />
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
                  textLength="80"
                  lengthAdjust="spacingAndGlyphs"
                  style={{ font: "700 15px var(--font-phantom)", letterSpacing: "-.45px" }}
                  fill="white"
                >
                  {t("source")}
                </text>
              </svg>
            </div>
            <div className="hcb-summary">
              <h2 className="hcb-title">{t("title")}</h2>
              <p className="hcb-prose">{t("foundation")}</p>
              <p className="hcb-prose">{t("history")}</p>
              <div className="hcb-About-actions">
                <a className="hcb-foot-link" href="/" target="_blank" rel="noopener noreferrer">
                  {t("meet")}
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
                  {t("github")}
                  <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                    <use href="#hcb-er" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="hcb-closing" aria-label={t("label")}>
        <div className="hcb-wrap">
          <div className="hcb-closing-inner">
            <h2 className="hcb-title">
              {t.rich("deadline", { line: (chunks) => <span>{chunks}</span> })}
            </h2>
            <p className="hcb-prose hcb-closing-sub">{t("tell")}</p>
            <div className="hcb-closing-actions">
              <a
                className="hcb-btn"
                href="https://hcb.hackclub.com/applications/new"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("apply")}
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
                {t("ai")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </div>
            <nav className="hcb-closing-links" aria-label={t("more")}>
              <a
                href="https://hcb.hackclub.com/for/funders"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("funders")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a href="/fiscal-sponsorship/open-source" target="_blank" rel="noopener noreferrer">
                {t("source")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a
                href="https://hcb.hackclub.com/docs/api/v3"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("api")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a href="https://hcb.hackclub.com/" target="_blank" rel="noopener noreferrer">
                {t("signIn")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </nav>
            <p className="hcb-closing-legal">{t("legal")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
