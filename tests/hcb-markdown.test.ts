import { expect, test } from "bun:test";
import { landingLocales } from "../app/[locale]/fiscal-sponsorship/_landing/locales";
import { renderHcbMarkdown } from "../lib/hcb-markdown";

for (const locale of landingLocales) {
  test(`${locale} HCB Markdown has every answer and no leftover tags`, async () => {
    const { HcbLanding } = (await import(`../messages/${locale}.json`)).default;
    const md = renderHcbMarkdown((key) => {
      const value = key
        .split(".")
        .reduce((node: Record<string, never>, part) => node?.[part], HcbLanding);
      if (typeof value !== "string") throw new Error(`Missing message: ${key}`);
      return value;
    }, "https://hackclub.com/fiscal-sponsorship");

    expect(md).not.toMatch(/<\/?\w+>|\{\w+\}|undefined/);
    expect(md).toContain(HcbLanding.questions.adultTitle);
    expect(md).toContain("](https://hcb.hackclub.com/for/ai-safety)");
    expect(md).toContain("](https://hcb.hackclub.com/for/funders)");
    expect(md).not.toMatch(/^# /m);
  });
}
