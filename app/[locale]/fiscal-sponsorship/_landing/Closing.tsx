import { useTranslations } from "next-intl";
export function Closing() {
  const t = useTranslations("HcbLanding.closing");
  return (
    <section className="hcb-closing" aria-label={t("label")}>
      <div className="hcb-wrap">
        <h2 className="hcb-title">{t("title")}</h2>
        <p className="hcb-prose hcb-closing-sub">{t("body")}</p>
        <div className="hcb-closing-actions">
          <a
            className="btn bg-primary gap-2"
            href="https://hcb.hackclub.com/applications/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("apply")}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </a>
          <a className="hcb-foot-link fontBold" href="mailto:hcb@hackclub.com">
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
