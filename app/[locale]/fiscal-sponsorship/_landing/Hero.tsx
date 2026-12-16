"use client";
import { createTranslator, useLocale } from "next-intl";
import type { LandingCopy } from "./messages";
import { useEffect, useRef, type PointerEvent } from "react";
import { useReferral } from "../useReferral";
import { FunderStrip } from "./FunderStrip";

function openEligibility() {
  const fit = document.querySelector<HTMLDetailsElement>("#who-can-apply");
  if (fit) fit.open = true;
}

export function Hero({ copy }: { copy: LandingCopy["hero"] }) {
  const t = createTranslator({ locale: useLocale(), messages: copy });
  const referral = useReferral();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    function reveal() {
      if (location.hash === "#who-can-apply") {
        openEligibility();
        document.getElementById("who-can-apply")?.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => {
      window.removeEventListener("hashchange", reveal);
      window.clearTimeout(timer.current);
    };
  }, []);
  function peek(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType === "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const photo = (event.target as Element).closest(".hcb-objects > div");
    if (!photo) return;
    window.clearTimeout(timer.current);
    event.currentTarget.querySelector(".is-peeking")?.classList.remove("is-peeking");
    photo.classList.add("is-peeking");
    timer.current = window.setTimeout(() => photo.classList.remove("is-peeking"), 1500);
  }

  return (
    <section className="hcb-hero" id="apply" aria-label={t("label")}>
      <div className="hcb-hero-in">
        <div className="hcb-heading">
          {referral && (
            <p className="hcb-referral">
              <strong>{t("referrer")}</strong> {referral}
            </p>
          )}
          <h1>
            <span>{t("line1")}</span> <span>{t("line2")}</span>
          </h1>
          <p className="hcb-lead">{t("lead")}</p>
          <div className="hcb-act">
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
            <a className="hcb-link" href="#comparison">
              {t("compare")}
              <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#hcb-arrow-down" />
              </svg>
            </a>
          </div>
          <div className="hcb-quick">
            <a href="#fees">{t("pricing")}</a>
            <span aria-hidden="true">·</span>
            <a href="#who-can-apply" onClick={openEligibility}>
              {t("eligibility")}
            </a>
          </div>
        </div>
        <div className="hcb-objects" onPointerUp={peek} aria-hidden="true">
          <div className="hcb-plastic">
            <div className="hcb-card-face">
              <img src="/fiscal-sponsorship/emburse-chip.svg" alt="" />
              <span>•••• •••• •••• 2018</span>
              <strong>
                HACK CLUB <small>{t("active")}</small>
              </strong>
            </div>
          </div>
          <div className="hcb-photo">
            <div className="hcb-paperpic">
              <img alt="" src="/assets/hero_photo10.webp" />
            </div>
          </div>
          <div className="hcb-robopic">
            <div className="hcb-paperpic">
              <div className="hcb-forum"></div>
            </div>
          </div>
          <div className="hcb-robotpic">
            <div className="hcb-paperpic">
              <div className="hcb-robot"></div>
            </div>
          </div>
        </div>
      </div>
      <FunderStrip title={t("funders")} pause={t("pauseLogos")} resumeLabel={t("resumeLogos")} />
      <a
        className="hcb-guide hcb-wrap"
        href="https://hcb.hackclub.com/for/ai-safety"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="hcb-orbit"
          viewBox="0 0 80 80"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        >
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(0.00 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(10.59 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(21.18 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(31.76 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(42.35 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(52.94 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(63.53 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(74.12 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(84.71 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(95.29 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(105.88 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(116.47 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(127.06 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(137.65 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(148.24 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(158.82 40 40)" />
          <ellipse cx="40" cy="40" rx="16" ry="35" transform="rotate(169.41 40 40)" />
        </svg>
        <div className="hcb-guide-copy">
          <h2>{t("aiTitle")}</h2>
          <p>{t("aiBody")}</p>
        </div>
        <span className="hcb-guide-cta">
          {t("aiLink")}
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-er" />
          </svg>
        </span>
      </a>
      <div className="hcb-audits hcb-wrap">
        <strong>{t("audits")}</strong>
        <a
          className="hcb-foot-link"
          href="https://the.hackfoundation.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("reports")}
          <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-er" />
          </svg>
        </a>
        <a
          className="hcb-foot-link"
          href="https://hcb.hackclub.com/for/funders"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("guide")}
          <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-er" />
          </svg>
        </a>
      </div>
    </section>
  );
}
