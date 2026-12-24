import { useTranslations } from "next-intl";
import { richTags, links } from "./richTags";
import { HcbLink } from "../HcbLink";
export function Questions() {
  const t = useTranslations("HcbLanding.questions");
  return (
    <section className="hcb-questions" id="questions">
      <div className="hcb-wrap hcb-enquiries">
        <div>
          <h2 className="hcb-title">{t("title")}</h2>
          <p className="hcb-prose hcb-contacts">
            {t("contact")}
            <br />
            <a href="mailto:hcb@hackclub.com">hcb@hackclub.com</a>
            <br />
            <a href="tel:+18442372290">+1 (844) 237-2290</a>
          </p>
          <HcbLink
            className="hcb-secondary"
            href="https://hcb.hackclub.com/for/ai-safety"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("aiSafetyLink")}
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </HcbLink>
        </div>
        <div className="hcb-faq">
          <details>
            <summary>{t("whatTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("whatBody", richTags)}</p>
            </div>
          </details>
          <details id="who-can-apply">
            <summary>{t("whoTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("whoIntro", richTags)}</p>
              <ul>
                <li>{t.rich("whoBudget", richTags)}</li>
                <li>{t.rich("whoFunder", richTags)}</li>
                <li>{t.rich("whoYouth", richTags)}</li>
              </ul>
              <p>
                <HcbLink
                  href="https://hcb.hackclub.com/applications/new"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("whoLink")}
                </HcbLink>
              </p>
            </div>
          </details>
          <details>
            <summary>{t("adultTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("adultBody", richTags)}</p>
            </div>
          </details>
          <details>
            <summary>{t("aiTitle")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich("aiBody", {
                  guide: (chunks) => (
                    <HcbLink
                      href="https://hcb.hackclub.com/for/ai-safety"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </HcbLink>
                  ),
                })}
              </p>
            </div>
          </details>
          <details>
            <summary>{t("nonprofitTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("nonprofitBody", richTags)}</p>
            </div>
          </details>
          <details>
            <summary>{t("grantsTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t("grantsBody")}</p>
            </div>
          </details>
          <details>
            <summary>{t("readyTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t.rich("readyBody", links({ email: "mailto:hcb@hackclub.com" }))}</p>
            </div>
          </details>
          <details>
            <summary>{t("reviewTitle")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich("reviewBody", {
                  ...links({
                    audits: "https://the.hackfoundation.org/",
                  }),
                  guide: (chunks) => (
                    <HcbLink
                      href="https://hcb.hackclub.com/for/funders"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </HcbLink>
                  ),
                })}
              </p>
            </div>
          </details>
          <details>
            <summary>{t("spendTitle")}</summary>
            <div className="hcb-acc-body">
              <p>{t("spendBody")}</p>
            </div>
          </details>
          <details>
            <summary>{t("publicTitle")}</summary>
            <div className="hcb-acc-body">
              <p>
                {t.rich(
                  "publicBody",
                  links({
                    ledger: "https://hcb.hackclub.com/reboot",
                    api: "https://hcb.hackclub.com/docs/api",
                  }),
                )}
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
