import { useTranslations } from "next-intl";
import { links } from "./richTags";
export function Testimonials() {
  const t = useTranslations("HcbLanding.testimonials");
  return (
    <section className="hcb-testimonials" aria-label={t("label")}>
      <div className="hcb-wrap hcb-quotes">
        <figure className="hcb-quote">
          <blockquote>{t("jasmineQuote")}</blockquote>
          <figcaption>
            <img alt="" src="/fiscal-sponsorship/quotes/jasmine-sun.webp" />
            <div>
              <strong>Jasmine Sun</strong>
              <span className="hcb-raised">{t("jasmineRaised")}</span>{" "}
              {t.rich("jasmineRole", {
                ...links({
                  link: "https://joinreboot.org/",
                  nyt: "https://www.nytimes.com/2026/04/30/opinion/ai-labor-work-force-silicon-valley.html",
                }),
                funders: (chunks) => <span>{chunks}</span>,
              })}
            </div>
          </figcaption>
        </figure>
        <figure className="hcb-quote">
          <blockquote>{t("richardQuote")}</blockquote>
          <figcaption>
            <img
              alt=""
              src="/fiscal-sponsorship/quotes/richard-littauer.webp"
              width="256"
              height="256"
            />
            <div>
              <strong>Richard Littauer</strong>
              <span className="hcb-raised">{t("richardRaised")}</span>{" "}
              {t.rich("richardRole", {
                ...links({ link: "https://curioss.org/" }),
                funders: (chunks) => <span>{chunks}</span>,
              })}
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
