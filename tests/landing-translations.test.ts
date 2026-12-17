import { expect, test } from "bun:test";
import { landingLocales } from "../app/[locale]/fiscal-sponsorship/_landing/locales";
import { routing } from "../i18n/routing";

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ""): [string, string][] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string"
      ? [[prefix + key, value] as [string, string]]
      : flatten(value, `${prefix}${key}.`),
  );
}

async function landingMessages(locale: string) {
  const messages = (await import(`../messages/${locale}.json`)).default;
  return new Map(flatten(messages.HcbLanding ?? {}));
}

const tokens = (message: string) => (message.match(/<\/?\w+>|\{\w+\}/g) ?? []).sort();

const english = await landingMessages("en");

for (const locale of routing.locales.filter((locale) => locale !== "en")) {
  const translated = await landingMessages(locale);

  test(`${locale} landing page strings keep the English keys, tags and placeholders`, () => {
    for (const [key, message] of translated) {
      expect(english.has(key), `${key} is not in en.json`).toBe(true);
      expect(tokens(message), key).toEqual(tokens(english.get(key)!));
    }
  });

  if (landingLocales.includes(locale)) {
    test(`${locale} landing page is fully translated`, () => {
      expect([...english.keys()].filter((key) => !translated.has(key))).toEqual([]);
    });
  }
}
