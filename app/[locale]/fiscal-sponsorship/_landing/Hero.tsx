"use client";
import { useTranslations } from "next-intl";
import { richTags } from "./richTags";

import { useState, useEffect, useRef, type PointerEvent } from "react";
import { useReferral } from "../useReferral";
import { HcbLink } from "../HcbLink";
import { FunderStrip } from "./FunderStrip";

function openEligibility() {
  const fit = document.querySelector<HTMLDetailsElement>("#who-can-apply");
  if (fit) fit.open = true;
}

export function Hero() {
  const t = useTranslations("HcbLanding");
  const [frozen, setFrozen] = useState(false);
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
    <section className="hcb-hero" id="apply" aria-label={t("hero.label")}>
      <div className="hcb-hero-in">
        <div className="hcb-heading">
          {referral && (
            <p className="hcb-referral">{t.rich("hero.referredBy", { ...richTags, referral })}</p>
          )}
          <h1 className="headline">{t.rich("hero.title", richTags)}</h1>
          <p className="hcb-lead">{t.rich("hero.lead", richTags)}</p>
          <div className="hcb-act">
            <HcbLink
              className="btn bg-primary gap-2"
              href="https://hcb.hackclub.com/applications/new"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("hero.apply")}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <use href="#hcb-rt" />
              </svg>
            </HcbLink>
            <a className="hcb-link" href="#comparison">
              {t("hero.compare")}
              <svg className="hcb-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#hcb-arrow-down" />
              </svg>
            </a>
          </div>
          <div className="hcb-quick">
            <a href="#fees">{t("hero.pricing")}</a>
            <span aria-hidden="true">·</span>
            <a href="#who-can-apply" onClick={openEligibility}>
              {t("hero.whoCanApply")}
            </a>
          </div>
        </div>
        <div className="hcb-objects" onPointerOver={peek}>
          <div className="hcb-plastic">
            <button
              type="button"
              className="hcb-card-face"
              aria-label={t("hero.cardLabel")}
              aria-pressed={frozen}
              onClick={() => setFrozen(!frozen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                fillRule="evenodd"
                strokeLinejoin="round"
                strokeMiterlimit="1.414"
                aria-label="freeze"
                clipRule="evenodd"
                preserveAspectRatio="xMidYMid meet"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <g>
                  <path d="M17,4.923c0,-0.51 -0.448,-0.923 -1,-0.923c-0.552,0 -1,0.413 -1,0.923l0,2.414c-0.471,-0.313 -0.871,-0.673 -1.482,-1.227c-0.354,-0.424 -0.984,-0.482 -1.408,-0.128c-0.425,0.353 -0.482,0.984 -0.128,1.409c0.628,0.685 1.864,1.859 3.018,2.365l0,12.488c-1.154,0.506 -2.39,1.68 -3.018,2.365c-0.354,0.425 -0.297,1.056 0.128,1.409c0.424,0.354 1.054,0.296 1.408,-0.128c0.611,-0.554 1.011,-0.914 1.482,-1.227l0,2.414c0,0.51 0.448,0.923 1,0.923c0.552,0 1,-0.413 1,-0.923l0,-2.414c0.471,0.313 0.87,0.673 1.482,1.227c0.353,0.424 0.984,0.482 1.408,0.128c0.424,-0.353 0.481,-0.984 0.128,-1.409c-0.629,-0.685 -1.864,-1.859 -3.018,-2.365l0,-12.488c1.154,-0.506 2.389,-1.68 3.018,-2.365c0.353,-0.425 0.296,-1.056 -0.128,-1.409c-0.424,-0.354 -1.055,-0.296 -1.408,0.128c-0.612,0.554 -1.011,0.914 -1.482,1.227l0,-2.414Z"></path>
                  <path d="M26.092,11.328c0.442,-0.255 0.576,-0.849 0.3,-1.328c-0.276,-0.478 -0.858,-0.659 -1.3,-0.404l-2.09,1.207c0.035,-0.564 0.148,-1.091 0.322,-1.897c0.191,-0.518 -0.075,-1.093 -0.593,-1.284c-0.519,-0.19 -1.094,0.076 -1.284,0.594c-0.279,0.887 -0.679,2.544 -0.54,3.796l-10.815,6.244c-1.015,-0.746 -2.65,-1.229 -3.557,-1.43c-0.545,-0.094 -1.062,0.27 -1.156,0.815c-0.094,0.544 0.27,1.061 0.815,1.155c0.785,0.252 1.297,0.418 1.803,0.67l-2.09,1.207c-0.442,0.255 -0.576,0.849 -0.3,1.327c0.276,0.479 0.858,0.66 1.3,0.405l2.09,-1.207c-0.035,0.564 -0.147,1.091 -0.322,1.897c-0.19,0.518 0.075,1.093 0.594,1.284c0.518,0.19 1.093,-0.076 1.284,-0.594c0.279,-0.887 0.678,-2.544 0.539,-3.797l10.815,-6.244c1.015,0.747 2.65,1.23 3.558,1.431c0.544,0.094 1.062,-0.27 1.156,-0.815c0.094,-0.544 -0.271,-1.061 -0.815,-1.155c-0.786,-0.253 -1.298,-0.418 -1.804,-0.67l2.09,-1.207Z"></path>
                  <path d="M25.093,22.405c0.441,0.255 1.023,0.074 1.299,-0.405c0.276,-0.478 0.142,-1.072 -0.299,-1.327l-2.091,-1.207c0.507,-0.252 1.018,-0.418 1.804,-0.67c0.544,-0.094 0.909,-0.611 0.815,-1.155c-0.094,-0.545 -0.612,-0.909 -1.156,-0.815c-0.908,0.201 -2.542,0.684 -3.558,1.43l-10.815,-6.244c0.139,-1.252 -0.26,-2.909 -0.539,-3.796c-0.191,-0.518 -0.766,-0.784 -1.284,-0.594c-0.518,0.191 -0.784,0.766 -0.593,1.284c0.174,0.806 0.286,1.333 0.321,1.897l-2.09,-1.207c-0.442,-0.255 -1.023,-0.074 -1.3,0.404c-0.276,0.479 -0.142,1.073 0.3,1.328l2.09,1.207c-0.506,0.252 -1.018,0.417 -1.803,0.67c-0.544,0.094 -0.909,0.611 -0.815,1.155c0.094,0.545 0.612,0.909 1.156,0.815c0.907,-0.201 2.542,-0.684 3.557,-1.43l10.815,6.243c-0.138,1.253 0.261,2.91 0.54,3.797c0.19,0.518 0.765,0.784 1.284,0.594c0.518,-0.191 0.784,-0.766 0.593,-1.284c-0.174,-0.806 -0.287,-1.333 -0.322,-1.897l2.091,1.207Z"></path>
                </g>
              </svg>
              <img src="/fiscal-sponsorship/landing/emburse-chip.svg" alt="" />
              <span className="hcb-card-number">•••• •••• •••• 4242</span>
              <strong>
                {t("hero.cardName")} <small>{t("hero.cardActive")}</small>
                <small>{t("hero.cardFrozen")}</small>
              </strong>
              <span className="hcb-card-caption" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="currentColor"
                  fillRule="evenodd"
                  strokeLinejoin="round"
                  strokeMiterlimit="1.414"
                  aria-label="freeze"
                  clipRule="evenodd"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <g>
                    <path d="M17,4.923c0,-0.51 -0.448,-0.923 -1,-0.923c-0.552,0 -1,0.413 -1,0.923l0,2.414c-0.471,-0.313 -0.871,-0.673 -1.482,-1.227c-0.354,-0.424 -0.984,-0.482 -1.408,-0.128c-0.425,0.353 -0.482,0.984 -0.128,1.409c0.628,0.685 1.864,1.859 3.018,2.365l0,12.488c-1.154,0.506 -2.39,1.68 -3.018,2.365c-0.354,0.425 -0.297,1.056 0.128,1.409c0.424,0.354 1.054,0.296 1.408,-0.128c0.611,-0.554 1.011,-0.914 1.482,-1.227l0,2.414c0,0.51 0.448,0.923 1,0.923c0.552,0 1,-0.413 1,-0.923l0,-2.414c0.471,0.313 0.87,0.673 1.482,1.227c0.353,0.424 0.984,0.482 1.408,0.128c0.424,-0.353 0.481,-0.984 0.128,-1.409c-0.629,-0.685 -1.864,-1.859 -3.018,-2.365l0,-12.488c1.154,-0.506 2.389,-1.68 3.018,-2.365c0.353,-0.425 0.296,-1.056 -0.128,-1.409c-0.424,-0.354 -1.055,-0.296 -1.408,0.128c-0.612,0.554 -1.011,0.914 -1.482,1.227l0,-2.414Z"></path>
                    <path d="M26.092,11.328c0.442,-0.255 0.576,-0.849 0.3,-1.328c-0.276,-0.478 -0.858,-0.659 -1.3,-0.404l-2.09,1.207c0.035,-0.564 0.148,-1.091 0.322,-1.897c0.191,-0.518 -0.075,-1.093 -0.593,-1.284c-0.519,-0.19 -1.094,0.076 -1.284,0.594c-0.279,0.887 -0.679,2.544 -0.54,3.796l-10.815,6.244c-1.015,-0.746 -2.65,-1.229 -3.557,-1.43c-0.545,-0.094 -1.062,0.27 -1.156,0.815c-0.094,0.544 0.27,1.061 0.815,1.155c0.785,0.252 1.297,0.418 1.803,0.67l-2.09,1.207c-0.442,0.255 -0.576,0.849 -0.3,1.327c0.276,0.479 0.858,0.66 1.3,0.405l2.09,-1.207c-0.035,0.564 -0.147,1.091 -0.322,1.897c-0.19,0.518 0.075,1.093 0.594,1.284c0.518,0.19 1.093,-0.076 1.284,-0.594c0.279,-0.887 0.678,-2.544 0.539,-3.797l10.815,-6.244c1.015,0.747 2.65,1.23 3.558,1.431c0.544,0.094 1.062,-0.27 1.156,-0.815c0.094,-0.544 -0.271,-1.061 -0.815,-1.155c-0.786,-0.253 -1.298,-0.418 -1.804,-0.67l2.09,-1.207Z"></path>
                    <path d="M25.093,22.405c0.441,0.255 1.023,0.074 1.299,-0.405c0.276,-0.478 0.142,-1.072 -0.299,-1.327l-2.091,-1.207c0.507,-0.252 1.018,-0.418 1.804,-0.67c0.544,-0.094 0.909,-0.611 0.815,-1.155c-0.094,-0.545 -0.612,-0.909 -1.156,-0.815c-0.908,0.201 -2.542,0.684 -3.558,1.43l-10.815,-6.244c0.139,-1.252 -0.26,-2.909 -0.539,-3.796c-0.191,-0.518 -0.766,-0.784 -1.284,-0.594c-0.518,0.191 -0.784,0.766 -0.593,1.284c0.174,0.806 0.286,1.333 0.321,1.897l-2.09,-1.207c-0.442,-0.255 -1.023,-0.074 -1.3,0.404c-0.276,0.479 -0.142,1.073 0.3,1.328l2.09,1.207c-0.506,0.252 -1.018,0.417 -1.803,0.67c-0.544,0.094 -0.909,0.611 -0.815,1.155c0.094,0.545 0.612,0.909 1.156,0.815c0.907,-0.201 2.542,-0.684 3.557,-1.43l10.815,6.243c-0.138,1.253 0.261,2.91 0.54,3.797c0.19,0.518 0.765,0.784 1.284,0.594c0.518,-0.191 0.784,-0.766 0.593,-1.284c-0.174,-0.806 -0.287,-1.333 -0.322,-1.897l2.091,1.207Z"></path>
                  </g>
                </svg>
                <span className="hcb-card-ready">
                  {t.rich("hero.cardPrompt", {
                    action: (chunks) => <span className="hcb-card-action">{chunks}</span>,
                  })}
                </span>
                <span className="hcb-card-frozen">{t("hero.cardFrozenHint")}</span>
              </span>
            </button>
          </div>
          <div className="hcb-photo">
            <div className="hcb-paperpic">
              <img alt={t("hero.photoLaptopAlt")} src="/assets/hero_photo10.webp" />
            </div>
          </div>
          <div className="hcb-photo-left">
            <div className="hcb-paperpic">
              <img
                alt={t("hero.photoAssembleAlt")}
                src="/fiscal-sponsorship/landing/assemble.webp"
              />
            </div>
          </div>
          <div className="hcb-photo-right">
            <div className="hcb-paperpic">
              <img alt={t("hero.photoBeachAlt")} src="/assets/hero_photo5.webp" />
            </div>
          </div>
        </div>
      </div>
      <FunderStrip />{" "}
      <HcbLink
        className="hcb-guide hcb-wrap card card--hover link-reset"
        href="https://hcb.hackclub.com/for/ai-safety"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="hcb-orbit"
          aria-hidden="true"
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M31 17V11L23 3H9Q6 3 6 6V34Q6 37 9 37H28Q31 37 31 34V30M22 4V12H30M12 12H16M12 18H22" />
          <path d="M11 30Q18 17 16 27T21 28L23 30M26 28L27 24L35 16L38 19L30 27Z" />
        </svg>
        <div className="hcb-guide-copy">
          <h2>{t("aiSafety.title")}</h2>
          <p>{t.rich("aiSafety.body", { extra: (chunks) => <span>{chunks}</span> })}</p>
        </div>
        <span className="hcb-guide-cta">
          {t("aiSafety.cta")}
          <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-rt" />
          </svg>
        </span>
      </HcbLink>
      <div className="hcb-audits hcb-wrap">
        <strong>{t("audits.summary")}</strong>
        <a
          className="hcb-foot-link"
          href="https://the.hackfoundation.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("audits.auditsLink")}
          <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-er" />
          </svg>
        </a>
        <HcbLink
          className="hcb-foot-link"
          href="https://hcb.hackclub.com/for/funders"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("audits.fundersLink")}
          <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
            <use href="#hcb-rt" />
          </svg>
        </HcbLink>
      </div>
    </section>
  );
}
