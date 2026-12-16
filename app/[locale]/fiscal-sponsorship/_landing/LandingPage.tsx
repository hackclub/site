import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./landing.css";
import { Hero } from "./Hero";
import { Testimonials } from "./Testimonials";
import { ProductTour } from "./ProductTour";
import { Projects } from "./Projects";
import { Fees } from "./Fees";
import { Comparison } from "./Comparison";
import { Questions } from "./Questions";
import { About } from "./About";
import { Closing } from "./Closing";
import { SectionNav } from "./SectionNav";

export function LandingPage() {
  return (
    <>
      <div className="hcb-landing">
        <Navbar />
        <SectionNav label="HCB sections">
          {" "}
          <div className="hcb-subnav-in">
            <a className="hcb-sub-brand" href="#apply">
              <img src="/fiscal-sponsorship/landing/hcb.svg" alt="" />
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
              <a className="hcb-sub-apply" href="https://hcb.hackclub.com/applications/new">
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
        </SectionNav>
        <main id="main">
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
          <div id="hcb-home">
            <article aria-label="HCB fiscal sponsorship">
              <Hero />
              <Testimonials />
              <ProductTour />
              <Projects />
              <Fees />
              <Comparison />
              <Questions />
              <About />
              <Closing />
            </article>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
