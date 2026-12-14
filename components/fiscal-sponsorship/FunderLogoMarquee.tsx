"use client";

import { MARQUEE_FUNDER_LOGOS } from "./funders";

function LogoList({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <ul
      className="funder-marquee-list"
      aria-hidden={ariaHidden}
      aria-label={ariaHidden ? undefined : "Funders whose grants have reached HCB teams"}
    >
      {MARQUEE_FUNDER_LOGOS.map((funder) => (
        <li key={funder.name} className="funder-marquee-item">
          <a
            href={funder.href}
            target="_blank"
            rel="noopener noreferrer"
            className="funder-marquee-link"
            tabIndex={ariaHidden ? -1 : undefined}
          >
            <img
              src={funder.src}
              alt={ariaHidden ? "" : funder.name}
              title={funder.name}
              loading="eager"
              decoding="async"
              style={{ height: `${funder.height}px`, width: "auto" }}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function FunderLogoMarquee() {
  return (
    <div className="funder-marquee-section">
      <div className="funder-marquee-viewport">
        <div className="funder-marquee-track">
          <LogoList />
          <LogoList ariaHidden />
        </div>
      </div>
      <style jsx>{`
        .funder-marquee-section {
          width: 100%;
          max-width: 1600px;
          margin: 2rem auto 0;
          padding: 0;
          position: relative;
          z-index: 1;
        }
        .funder-marquee-viewport {
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 7%,
            black 93%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 7%,
            black 93%,
            transparent 100%
          );
        }
        .funder-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: funder-marquee-scroll 65s linear infinite;
          will-change: transform;
        }
        .funder-marquee-viewport:hover .funder-marquee-track,
        .funder-marquee-viewport:focus-within .funder-marquee-track {
          animation-play-state: paused;
        }
        .funder-marquee-track :global(.funder-marquee-list) {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          padding: 4px 2.5rem 4px 0;
          margin: 0;
          list-style: none;
          flex-shrink: 0;
        }
        .funder-marquee-track :global(.funder-marquee-item) {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .funder-marquee-track :global(.funder-marquee-link) {
          display: inline-flex;
          align-items: center;
          border-radius: 6px;
        }
        .funder-marquee-track :global(.funder-marquee-link:focus-visible) {
          outline: 2px solid white;
          outline-offset: 4px;
        }
        .funder-marquee-track :global(.funder-marquee-item img) {
          display: block;
          max-width: none;
          object-fit: contain;
          filter: brightness(0) invert(1) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.12));
          opacity: 0.94;
          transition: opacity 0.2s ease;
        }
        .funder-marquee-track :global(.funder-marquee-link:hover img),
        .funder-marquee-track :global(.funder-marquee-link:focus-visible img) {
          opacity: 1;
        }
        @keyframes funder-marquee-scroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .funder-marquee-viewport {
            mask-image: none;
            -webkit-mask-image: none;
          }
          .funder-marquee-track {
            animation: none;
            width: 100%;
            will-change: auto;
          }
          .funder-marquee-track :global(.funder-marquee-list[aria-hidden="true"]) {
            display: none;
          }
          .funder-marquee-track :global(.funder-marquee-list) {
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
            flex-shrink: 1;
            gap: 1.5rem 2.25rem;
            padding: 4px 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
