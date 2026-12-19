import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { richTags } from "./richTags";
export function Projects() {
  const t = useTranslations("HcbLanding.projects");
  return (
    <section className="hcb-projects" id="organizations">
      <div className="hcb-wrap">
        <div className="hcb-project-head">
          <div>
            <h2 className="hcb-title">{t("title")}</h2>
            <p className="hcb-prose">{t("body")}</p>
          </div>
          <Link className="hcb-foot-link hcb-directory" href="/fiscal-sponsorship/directory">
            {t("browseAll")}
            <svg className="hcb-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <use href="#hcb-rt" />
            </svg>
          </Link>
        </div>
        <div className="hcb-grid">
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/reboot"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img src="/fiscal-sponsorship/reboot-bg.webp" alt={t("rebootAlt")} />
            </div>
            <div>
              <span className="badge bg-info ml-0">{t("rebootBadge")}</span>
              <h3 className="hcb-tile-name">
                Reboot
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t.rich("rebootBody", richTags)}</p>
            </div>
          </a>
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/ai-security-forum"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img src="/fiscal-sponsorship/ai-security-forum-bg.webp" alt={t("aiSecurityAlt")} />
            </div>
            <div>
              <span className="badge bg-info ml-0">{t("aiSecurityBadge")}</span>
              <h3 className="hcb-tile-name">
                AI Security Forum
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t("aiSecurityBody")}</p>
            </div>
          </a>
          <a
            className="hcb-tile card card--hover link-reset"
            href="https://hcb.hackclub.com/green-mountain-robotics"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="hcb-tile-photo">
              <img
                src="/fiscal-sponsorship/green-mountain-robotics-bg.webp"
                alt={t("roboticsAlt")}
              />
            </div>
            <div>
              <span className="badge bg-info ml-0">{t("roboticsBadge")}</span>
              <h3 className="hcb-tile-name">
                Green Mountain Robotics
                <svg className="hcb-ext" viewBox="0 0 16 16" aria-hidden="true">
                  <use href="#hcb-er" />
                </svg>
              </h3>
              <p className="hcb-tile-sub">{t("roboticsBody")}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
