import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { Hero } from "../app/[locale]/fiscal-sponsorship/_landing/Hero";
import { Fees } from "../app/[locale]/fiscal-sponsorship/_landing/Fees";
import { Comparison } from "../app/[locale]/fiscal-sponsorship/_landing/Comparison";
import { expect, test } from "bun:test";
import { estimate } from "../app/[locale]/fiscal-sponsorship/_landing/estimate";
import { routing } from "../i18n/routing";
import english from "../messages/fiscal-sponsorship/en.json";

test("No funds raised still leaves the nonprofit setup cost", () => {
  expect(estimate(0)).toEqual({ fee: 0, hcb: 0, other: [0, 0], nonprofit: [-15000, -5000] });
});
test("Year-one costs include both overhead and setup", () => {
  expect(estimate(100000)).toEqual({
    fee: 7000,
    hcb: 93000,
    other: [85000, 92000],
    nonprofit: [55000, 75000],
  });
  expect(estimate(10000).nonprofit).toEqual([-8000, 3000]);
});
test("The displayed ranges stay ordered across the slider", () => {
  for (let raised = 0; raised <= 1000000; raised += 10000) {
    const { hcb, fee, other, nonprofit } = estimate(raised);
    expect(hcb + fee).toBe(raised);
    expect(other[0]).toBeLessThanOrEqual(other[1]);
    expect(nonprofit[0]).toBeLessThanOrEqual(nonprofit[1]);
  }
});

test("Every site language has the full landing page, including rich text and calculator placeholders", async () => {
  function placeholders(messages: Record<string, Record<string, string>>) {
    return Object.fromEntries(
      Object.entries(messages).flatMap(([section, fields]) =>
        Object.entries(fields).map(([key, text]) => [
          section + "." + key,
          text.trim() ? (text.match(/<\/?\w+>|\{\w+\}/g) ?? []).sort() : null,
        ]),
      ),
    );
  }
  const expected = placeholders(english);
  for (const locale of routing.locales) {
    const messages = (await import(`../messages/fiscal-sponsorship/${locale}.json`)).default;
    expect(placeholders(messages)).toEqual(expected);
  }
});

test("Visitors can find eligibility and understand the estimates in both sections", () => {
  const provider = {
    locale: "en",
    timeZone: "UTC",
    messages: {},
    children: [
      createElement(Hero, { key: "hero", copy: english.hero }),
      createElement(Fees, { key: "fees", copy: english.fees }),
      createElement(Comparison, {
        key: "comparison",
        copy: english.comparison,
        fees: english.fees,
      }),
    ],
  };
  const html = renderToStaticMarkup(createElement(NextIntlClientProvider, provider));
  expect(html).toContain('href="#who-can-apply"');
  expect(html.match(/>You keep</g)).toHaveLength(3);
  expect(html).toContain("If you raise $100,000, you keep an estimated $93,000");
  expect(html.split(english.fees.feeTitle)).toHaveLength(3);
  for (const id of ["tip-sponsor", "tip-comparison-sponsor"]) {
    expect(html).toContain('aria-describedby="' + id + '"');
    expect(html.split('id="' + id + '"')).toHaveLength(2);
  }
});
