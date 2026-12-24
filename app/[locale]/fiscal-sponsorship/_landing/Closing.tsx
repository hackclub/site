import { useTranslations } from "next-intl";
import { HcbLink } from "../HcbLink";
export function Closing() {
  const t = useTranslations("HcbLanding.closing");
  return (
    <section className="hcb-closing" aria-label={t("label")}>
      <div className="hcb-wrap">
        <h2 className="hcb-title">{t("title")}</h2>
        <p className="hcb-prose hcb-closing-sub">{t("body")}</p>
        <div className="hcb-closing-actions">
          <HcbLink
            className="btn bg-primary gap-2"
            href="https://hcb.hackclub.com/applications/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("apply")}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </HcbLink>
          <a className="hcb-foot-link" href="mailto:hcb@hackclub.com">
            {t("talk")}
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-er" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
