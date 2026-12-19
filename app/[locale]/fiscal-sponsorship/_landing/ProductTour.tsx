"use client";
import { useTranslations } from "next-intl";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { richTags, links } from "./richTags";
import { storyPlayback } from "./storyPlayback";
import { DonationsStory } from "./DonationsStory";
import { CardsStory } from "./CardsStory";
import { ReimbursementsStory } from "./ReimbursementsStory";
import { ContractorsStory } from "./ContractorsStory";
import { BooksStory } from "./BooksStory";
import { IntegrationsStory } from "./IntegrationsStory";

const features = [
  {
    id: "donations",
    Story: DonationsStory,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 21S2 14 2 8.5C2 3 8 1.2 12 6.3 16 1.2 22 3 22 8.5 22 14 12 21 12 21Z" />
      </svg>
    ),
  },
  {
    id: "integrations",
    Story: IntegrationsStory,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
      </svg>
    ),
  },
  {
    id: "cards",
    Story: CardsStory,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M2 10h20M6 15h3" />
      </svg>
    ),
  },
  {
    id: "reimbursements",
    Story: ReimbursementsStory,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="m16 3 5 5-5 5m5-5H3m5 3-5 5 5 5m-5-5h18" />
      </svg>
    ),
  },
  {
    id: "contractors",
    Story: ContractorsStory,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <rect x="2" y="7" width="20" height="14" rx="3" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12a26 26 0 0 0 20 0M12 13v3" />
      </svg>
    ),
  },
  {
    id: "books",
    Story: BooksStory,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        fill="currentColor"
        fillRule="evenodd"
        strokeLinejoin="round"
        strokeMiterlimit="1.414"
        aria-label="view"
        clipRule="evenodd"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <g>
          <path
            d="M 2.06943 7.14746C 2.04023 7.08008 2.02279 7.03156 2.0125 7C 2.02279 6.96844 2.04023 6.91992 2.06943 6.85254C 2.15181 6.65991 2.2622 6.45642 2.43916 6.18579C 2.80449 5.62134 3.30807 5.00348 4.01971 4.36969C 5.46653 3.06451 7.38721 1.96802 10 2C 12.6128 1.96802 14.5335 3.06451 15.9803 4.36969C 16.6919 5.00348 17.1955 5.62134 17.5608 6.18579C 17.7378 6.45642 17.8482 6.65991 17.9306 6.85254C 17.9598 6.91992 17.9772 6.96844 17.9875 7C 17.9772 7.03156 17.9598 7.08008 17.9306 7.14746C 17.8482 7.34009 17.7378 7.54358 17.5608 7.81421C 17.1955 8.37866 16.6919 8.99652 15.9803 9.63031C 14.5335 10.9355 12.6128 12.032 10 12C 7.38721 12.032 5.46653 10.9355 4.01971 9.63031C 3.30807 8.99652 2.80449 8.37866 2.43916 7.81421C 2.2622 7.54358 2.15181 7.34009 2.06943 7.14746ZM 10 0C 6.88552 0.0319824 4.3062 1.43549 2.68483 2.88031C 1.86238 3.62152 1.18983 4.44116 0.762543 5.09546C 0.543196 5.4342 0.353159 5.7854 0.234196 6.05762C 0.120506 6.32007 0 6.66284 0 7C 0 7.33716 0.120506 7.67993 0.234196 7.94238C 0.353159 8.2146 0.543196 8.5658 0.762543 8.90454C 1.18983 9.55884 1.86238 10.3785 2.68483 11.1197C 4.3062 12.5645 6.88552 13.968 10 14C 13.1145 13.968 15.6938 12.5645 17.3152 11.1197C 18.1376 10.3785 18.8102 9.55884 19.2375 8.90454C 19.4568 8.5658 19.6468 8.2146 19.7658 7.94238C 19.8795 7.67993 20 7.33716 20 7C 20 6.66284 19.8795 6.32007 19.7658 6.05762C 19.6468 5.7854 19.4568 5.4342 19.2375 5.09546C 18.8102 4.44116 18.1376 3.62152 17.3152 2.88031C 15.6938 1.43549 13.1145 0.0319824 10 0ZM 12.5 6.5C 12.6546 6.5 12.8051 6.48248 12.9496 6.44928C 12.9827 6.62781 13 6.81189 13 7C 13 8.65686 11.6569 10 10 10C 8.34315 10 7 8.65686 7 7C 7 5.34314 8.34315 4 10 4C 10.1881 4 10.3722 4.01727 10.5507 4.05042C 10.5175 4.19495 10.5 4.3454 10.5 4.5C 10.5 5.60455 11.3954 6.5 12.5 6.5Z"
            transform="translate(6 9)"
          ></path>
        </g>
      </svg>
    ),
  },
] as const;
type FeatureId = (typeof features)[number]["id"];
const bodyTags = {
  ...richTags,
  ...links({
    api: "https://hcb.hackclub.com/docs/api",
    mcp: "https://help.hcb.hackclub.com/en/articles/19098606-how-do-i-connect-my-ai-assistant-to-hcb",
  }),
  ledger: (chunks: ReactNode) => (
    <a
      className="hcb-foot-link fontSemibold"
      href="https://hcb.hackclub.com/reboot"
      target="_blank"
      rel="noopener noreferrer"
    >
      {chunks}
      <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
        <use href="#hcb-er" />
      </svg>
    </a>
  ),
};
export function ProductTour() {
  const t = useTranslations("HcbLanding.tour");
  const [active, setActive] = useState<FeatureId>("donations");
  const [expanded, setExpanded] = useState(true);
  const demo = useRef<HTMLElement>(null);
  useEffect(() => {
    const stops = Array.from(demo.current!.querySelectorAll(".gift-story"), (root, index) =>
      storyPlayback(root, () => {
        setActive(features[(index + 1) % features.length].id);
        setExpanded(true);
      }),
    );
    return () => stops.forEach((stop) => stop());
  }, []);
  function select(id: FeatureId) {
    setExpanded(active !== id || !expanded);
    setActive(id);
  }
  function windowProps(id: FeatureId) {
    const hidden = id !== active;
    return {
      className: "hcb-window hcb-gift" + (hidden ? "" : " is-active"),
      "data-img": id,
      "aria-hidden": hidden,
      inert: hidden,
    };
  }
  return (
    <section id="how-it-works" className="hcb-tour">
      <div className="hcb-wrap">
        <h2 className="hcb-title">{t("title")}</h2>
        <div className="hcb-columns">
          <div>
            <p className="hcb-prose">{t.rich("intro", richTags)}</p>
            <div className="hcb-choices">
              {features.map(({ id, icon }) => {
                const open = expanded && id === active;
                return (
                  <div className="hcb-choice" key={id}>
                    <button
                      type="button"
                      onClick={() => select(id)}
                      aria-expanded={open}
                      aria-controls={"hc-t-" + id}
                    >
                      {icon}
                      {t(`${id}.title`)}
                    </button>
                    <div
                      className="hcb-choice-panel"
                      id={"hc-t-" + id}
                      data-open={open}
                      aria-hidden={!open}
                      inert={!open}
                    >
                      <div className="hcb-choice-inner">{t.rich(`${id}.body`, bodyTags)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <figure ref={demo} className="hcb-demo" data-show={active} aria-label={t("label")}>
              <svg className="hcb-wing" viewBox="0 0 490 490" aria-hidden="true" fill="none">
                <path
                  d="M-22 365C265 326 343 25 154 66S-182 518 162 414 727-91 245 200 200 571 551 207"
                  stroke="currentColor"
                  strokeWidth="37"
                  strokeLinecap="round"
                />
              </svg>
              {features.map(({ id, Story }) => (
                <div key={id} {...windowProps(id)}>
                  <Story />
                </div>
              ))}
            </figure>
            <div className="hcb-mini-foot">
              <span id="hc-demo-caption">{t(`${active}.caption`)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
