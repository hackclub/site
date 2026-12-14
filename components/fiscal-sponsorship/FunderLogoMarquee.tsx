"use client";

type FunderLogo = {
  name: string;
  src: string;
  height: number;
};

const FUNDER_LOGOS: FunderLogo[] = [
  {
    name: "Gates Foundation",
    src: "/fiscal-sponsorship/funders/gates-foundation.svg",
    height: 38,
  },
  {
    name: "Omidyar Network",
    src: "/fiscal-sponsorship/funders/omidyar-network.png",
    height: 28,
  },
  {
    name: "Survival and Flourishing Fund",
    src: "/fiscal-sponsorship/funders/sff.svg",
    height: 36,
  },
  {
    name: "Goldman Sachs Philanthropy Fund",
    src: "/fiscal-sponsorship/funders/goldman-sachs.svg",
    height: 36,
  },
  {
    name: "Longview Philanthropy",
    src: "/fiscal-sponsorship/funders/longview-philanthropy.svg",
    height: 32,
  },
  {
    name: "Future of Life Institute",
    src: "/fiscal-sponsorship/funders/future-of-life-institute.svg",
    height: 36,
  },
  {
    name: "Founders Pledge",
    src: "/fiscal-sponsorship/funders/founders-pledge.svg",
    height: 34,
  },
  {
    name: "Coefficient Giving",
    src: "/fiscal-sponsorship/funders/coefficient-giving.svg",
    height: 26,
  },
  {
    name: "Schmidt Sciences",
    src: "/fiscal-sponsorship/funders/schmidt-sciences.svg",
    height: 34,
  },
  {
    name: "BlueDot Impact",
    src: "/fiscal-sponsorship/funders/bluedot-impact.svg",
    height: 26,
  },
  {
    name: "Alfred P. Sloan Foundation",
    src: "/fiscal-sponsorship/funders/sloan-foundation.png",
    height: 30,
  },
  {
    name: "Ford Foundation",
    src: "/fiscal-sponsorship/funders/ford-foundation.png",
    height: 24,
  },
  {
    name: "William & Flora Hewlett Foundation",
    src: "/fiscal-sponsorship/funders/hewlett-foundation.png",
    height: 64,
  },
  {
    name: "Rockefeller Brothers Fund",
    src: "/fiscal-sponsorship/funders/rockefeller-brothers-fund.png",
    height: 30,
  },
  {
    name: "Argosy Foundation",
    src: "/fiscal-sponsorship/funders/argosy-foundation.png",
    height: 36,
  },
];

function LogoList({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <ul className="funder-marquee-list" aria-hidden={ariaHidden}>
      {FUNDER_LOGOS.map((funder) => (
        <li key={funder.name} className="funder-marquee-item">
          <img
            src={funder.src}
            alt={ariaHidden ? "" : funder.name}
            title={funder.name}
            loading="eager"
            decoding="async"
            style={{ height: `${funder.height}px`, width: "auto" }}
          />
        </li>
      ))}
    </ul>
  );
}

export function FunderLogoMarquee() {
  return (
    <div className="funder-marquee-section">
      <div
        className="funder-marquee-viewport"
        aria-label="Funders whose grants have reached HCB teams"
      >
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
        .funder-marquee-viewport:hover .funder-marquee-track {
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
        .funder-marquee-track :global(.funder-marquee-item img) {
          display: block;
          max-width: none;
          object-fit: contain;
          filter: brightness(0) invert(1) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.12));
          opacity: 0.94;
          transition: opacity 0.2s ease;
        }
        .funder-marquee-track :global(.funder-marquee-item img:hover) {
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
          .funder-marquee-track {
            animation: none;
            flex-wrap: wrap;
          }
          .funder-marquee-track :global(.funder-marquee-list[aria-hidden="true"]) {
            display: none;
          }
          .funder-marquee-track :global(.funder-marquee-list) {
            flex-wrap: wrap;
            gap: 1.5rem 2.25rem;
            padding-right: 0;
          }
        }
      `}</style>
    </div>
  );
}
