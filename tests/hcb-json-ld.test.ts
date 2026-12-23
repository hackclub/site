import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { landingLocales } from "../app/[locale]/fiscal-sponsorship/_landing/locales";
import { buildHcbJsonLd, HCB_FAQ, serializeJsonLd } from "../lib/hcb-json-ld";

type Node = Record<string, unknown>;

async function build(locale: string) {
  const { HcbLanding } = (await import(`../messages/${locale}.json`)).default;
  return buildHcbJsonLd({
    locale,
    title: "Title",
    description: "Description",
    message: (key) => {
      const value = key.split(".").reduce((node, part) => node?.[part], HcbLanding);
      if (typeof value !== "string") throw new Error(`Missing message: ${key}`);
      return value;
    },
  });
}

function references(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(references);
  if (typeof value !== "object" || value === null) return [];
  const node = value as Node;
  if (Object.keys(node).length === 1 && typeof node["@id"] === "string") return [node["@id"]];
  return Object.values(node).flatMap(references);
}

for (const locale of landingLocales) {
  test(`${locale} HCB JSON-LD is plain text with resolvable references`, async () => {
    const data = await build(locale);
    const json = JSON.stringify(data);
    expect(json).not.toMatch(/<\/?\w+>|\{\w+\}/);

    const ids = (data["@graph"] as Node[]).map((node) => node["@id"]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of references(data)) expect(ids).toContain(id);
  });
}

test("the FAQ markup covers every question on the page, in order", () => {
  const source = readFileSync("app/[locale]/fiscal-sponsorship/_landing/Questions.tsx", "utf8");
  const visible = [...source.matchAll(/<summary>\{t\("(\w+)"\)\}/g)].map((match) => match[1]);
  expect(Object.keys(HCB_FAQ)).toEqual(visible);
});

test("JSON-LD says HCB takes adult-led and AI safety projects", async () => {
  const faq = (await build("en"))["@graph"].find((node) => node["@type"] === "FAQPage") as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  for (const topic of ["adult-led", "AI safety"]) {
    const entry = faq.mainEntity.find(({ name }) => name.includes(topic));
    expect(entry?.acceptedAnswer.text).toStartWith("Yes.");
  }
});

test("serialized JSON-LD cannot close its script tag", () => {
  expect(serializeJsonLd({ name: "</script>" })).toBe('{"name":"\\u003c/script>"}');
});
