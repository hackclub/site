import { HCB_FAQ, HCB_FEATURES } from "@/lib/hcb-json-ld";

// Destinations for the link tags used in HcbLanding messages. Must match the page's own links.
const LINKS: Record<string, string> = {
  api: "https://hcb.hackclub.com/docs/api",
  audits: "https://the.hackfoundation.org/",
  email: "mailto:hcb@hackclub.com",
  ledger: "https://hcb.hackclub.com/reboot",
  mcp: "https://help.hcb.hackclub.com/en/articles/19098606-how-do-i-connect-my-ai-assistant-to-hcb",
};
// `guide` points somewhere different in each answer that uses it.
const GUIDES: Record<string, string> = {
  "questions.aiBody": "https://hcb.hackclub.com/for/ai-safety",
  "questions.reviewBody": "https://hcb.hackclub.com/for/funders",
};

/** Renders the HCB landing page as Markdown from the same messages visitors read. */
export function renderHcbMarkdown(message: (key: string) => string, pageUrl: string): string {
  const text = (key: string) =>
    message(key)
      .replace(/<\/p>\s*<p>/g, "\n\n")
      .replace(/<b>(.*?)<\/b>/g, "**$1**")
      .replace(/<(\w+)>(.*?)<\/\1>/g, (match, tag: string, label: string) => {
        const href = tag === "guide" ? GUIDES[key] : LINKS[tag];
        return href ? `[${label}](${href})` : match;
      })
      .replace(/<\/?\w+>/g, "")
      .trim();
  const cell = (key: string) => text(`comparison.${key}`);
  const row = (...cells: string[]) => `| ${cells.join(" | ")} |`;

  // The page opens with the "What is HCB?" answer, so the FAQ skips it.
  const { whatTitle: _intro, ...questions } = HCB_FAQ;
  const faq = Object.entries(questions).flatMap(([question, [first, ...criteria]]) => [
    `### ${text(`questions.${question}`)}`,
    text(`questions.${first}`),
    ...(criteria.length > 0
      ? [criteria.map((item) => `- ${text(`questions.${item}`)}`).join("\n")]
      : []),
  ]);

  return [
    text("questions.whatBody"),
    text("tour.intro"),
    `## ${text("questions.title")}`,
    ...faq,
    `## ${text("tour.title")}`,
    ...HCB_FEATURES.flatMap((feature) => [
      `### ${text(`tour.${feature}.title`)}`,
      text(`tour.${feature}.body`),
    ]),
    `## ${text("nav.pricing")}`,
    text("fees.body"),
    text("fees.notice"),
    `## ${text("comparison.title")}`,
    [
      row(cell("gettingStarted"), "HCB", cell("colSponsor"), cell("colNonprofit")),
      row("---", "---", "---", "---"),
      row(cell("timeLabel"), cell("timeHcb"), cell("timeSponsor"), cell("timeNonprofit")),
      row(cell("startupLabel"), "$0", cell("varies"), cell("startupNonprofit")),
      row(cell("feesLabel"), cell("feesHcb"), cell("feesSponsor"), cell("feesNonprofit")),
      row(cell("payrollLabel"), cell("included"), cell("varies"), cell("yourTeam")),
      row(cell("auditLabel"), cell("auditHcb"), cell("varies"), cell("noneYet")),
    ].join("\n"),
    `## ${text("about.title")}`,
    text("about.body"),
    `## ${text("closing.label")}`,
    [
      `- [${text("hero.apply")}](https://hcb.hackclub.com/applications/new)`,
      "- [hcb@hackclub.com](mailto:hcb@hackclub.com), +1 (844) 237-2290",
      `- [${text("nav.forFunders")}](https://hcb.hackclub.com/for/funders)`,
      `- [${text("projects.browseAll")}](${pageUrl}/directory)`,
    ].join("\n"),
  ].join("\n\n");
}
