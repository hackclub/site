import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
export function About() {
  const t = useTranslations("HcbLanding.about");
  return (
    <section className="hcb-about">
      <div className="hcb-wrap">
        <div className="hcb-about-inner">
          <div className="hcb-paperpic hcb-taped hcb-image-story">
            <img src="/assets/hero_photo9.webp" alt={t("photoAlt")} />
          </div>
          <div className="hcb-summary">
            <h2 className="hcb-title">{t("title")}</h2>
            <p className="hcb-prose">{t("body")}</p>
            <p className="hcb-prose">{t("mission")}</p>
            <div className="hcb-about-actions">
              <Link className="hcb-foot-link" href="/">
                {t("meetLink")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </Link>
              <a
                className="hcb-foot-link"
                href="https://github.com/hackclub/hcb"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("githubLink")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
              <a
                className="hcb-foot-link"
                href="https://mitchellh.com/writing/ghostty-non-profit#supporting-hack-club"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("ghosttyLink")}
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
