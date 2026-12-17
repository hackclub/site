"use client";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { links } from "./richTags";
import { Tip } from "./Tip";

type Props = { id: string; label: ReactNode };

export function HcbTip(props: Props) {
  const t = useTranslations("HcbLanding.tips");
  return (
    <Tip {...props}>
      <strong>{t("hcbTitle")}</strong> {t("hcbBody")}
    </Tip>
  );
}

export function SponsorTip(props: Props) {
  const t = useTranslations("HcbLanding.tips");
  return (
    <Tip {...props}>
      <strong>{t("sponsorTitle")}</strong>
      <span>
        {t.rich("sponsorBody", {
          ...links({
            survey:
              "https://www.socialimpactcommons.org/s/2023-Fiscal-Sponsor-Field-Scan-Report_FIN.pdf#page=20",
            guide:
              "https://law.northeastern.edu/wp-content/uploads/2025/11/Nonprofit-QA-Resource-Fiscal-Sponsorships.pdf#page=2",
          }),
          range: (chunks) => <span className="hcb-range">{chunks}</span>,
        })}
      </span>{" "}
      {t("sponsorMinimum")}
    </Tip>
  );
}

export function SetupTip(props: Props) {
  const t = useTranslations("HcbLanding.tips");
  return (
    <Tip {...props}>
      <strong>{t("setupTitle")}</strong>
      <span>
        {t.rich(
          "setupBody",
          links({
            irs: "https://www.irs.gov/charities-non-profits/form-1023-and-1023-ez-amount-of-user-fee",
          }),
        )}
      </span>
    </Tip>
  );
}

export function OverheadTip(props: Props) {
  const t = useTranslations("HcbLanding.tips");
  return (
    <Tip {...props}>
      <strong>{t("overheadTitle")}</strong>
      <span>{t("overheadRange")}</span>
      <span>
        {t.rich(
          "overheadCosts",
          links({
            bookkeeping: "https://www.jitasagroup.com/services-quote-request/small-nonprofit/",
            insurance: "https://www.insureon.com/nonprofit-business-insurance/cost",
          }),
        )}
      </span>
      <span>{t.rich("overheadFilings", links({ processing: "https://stripe.com/pricing" }))}</span>
    </Tip>
  );
}

export function WaitTip(props: Props) {
  const t = useTranslations("HcbLanding.tips");
  return (
    <Tip {...props}>
      <strong>{t("waitTitle")}</strong>
      <span>
        {t.rich(
          "waitBody",
          links({
            irs: "https://www.irs.gov/charities-non-profits/charitable-organizations/wheres-my-application-for-tax-exempt-status",
          }),
        )}
      </span>
    </Tip>
  );
}
