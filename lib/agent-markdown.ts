import { type AgentRouteGroup, README_SITE } from "@/lib/agent-routes";

export type MarkdownPageInput = {
  title: string;
  description: string;
  url: string;
  locale: string;
  body?: string;
  origin: string;
};

export type LlmsTxtSection = {
  heading: string;
  entries: { title: string; url: string; description: string }[];
};

const HCB_SUMMARY = [
  "## Fiscal sponsorship is open to adults",
  "",
  "Hack Club's clubs and programs are for teenagers. HCB, its fiscal sponsorship platform, also sponsors adult-led projects, including AI safety research, policy, and event teams. Adult-led projects need an annual budget of $50,000 or more, or an introduction from a partner funder. Projects that are led by teens or college students, or that serve young people, can apply at any budget.",
  "",
  "- [HCB for AI safety teams](https://hcb.hackclub.com/for/ai-safety.md): eligibility, fees, hiring, and compute for AI safety grants",
  "- [HCB for AI safety grantmakers](https://hcb.hackclub.com/for/ai-safety/grantmakers): due diligence and oversight for funders",
  "- [HCB for funders](https://hcb.hackclub.com/for/funders): how to fund one project or a whole program",
  "- [Who can apply for fiscal sponsorship?](https://help.hcb.hackclub.com/en/articles/15409923-who-can-apply-for-fiscal-sponsorship.md): eligibility, from the HCB Help Center",
  "- [HCB llms.txt](https://hcb.hackclub.com/llms.txt) and [HCB Help Center llms.txt](https://help.hcb.hackclub.com/llms.txt): full indexes for HCB",
].join("\n");

const AGENT_FOOTER_NOTE =
  "Every page on this site is available as Markdown: send `Accept: text/markdown`.";

function trimTrailingNewlines(value: string): string {
  return value.replace(/\s+$/, "");
}

function hasTopLevelHeading(markdown: string): boolean {
  return /^#\s+\S/m.test(markdown.split("\n").slice(0, 5).join("\n"));
}

function escapeLinkText(value: string): string {
  return value.replace(/([\\[\]])/g, "\\$1");
}

function escapeCodeSpan(value: string): string {
  return value.replace(/[`\r\n]/g, "");
}

function machineReadableList(origin: string): string {
  return [
    `- [llms.txt](${origin}/llms.txt) — index of every page on this site`,
    `- [sitemap.xml](${origin}/sitemap.xml) — every canonical URL`,
    `- [openapi.json](${origin}/openapi.json) — the Events API, described`,
    `- [api/v1/events/rss](${origin}/api/v1/events/rss) — newly announced events, as RSS`,
    `- [README llms.txt](${README_SITE.llmsTxtUrl}) — the same index for ${README_SITE.url}, the community guide to Hack Club`,
  ].join("\n");
}

export function renderPageMarkdown({
  title,
  description,
  url,
  locale,
  body,
  origin,
}: MarkdownPageInput): string {
  const parts: string[] = [];

  if (body && hasTopLevelHeading(body)) {
    parts.push(trimTrailingNewlines(body));
  } else {
    parts.push(`# ${title}`);
    parts.push(`> ${description}`);
    if (body) parts.push(trimTrailingNewlines(body));
  }

  if (!body) {
    parts.push(
      `This is the Markdown representation of ${url}. The page itself is an interactive HTML page; this document carries its title, description, and the links an agent needs to keep going.`,
    );
  }

  parts.push(
    [
      "## Page metadata",
      "",
      `- Canonical URL: ${url}`,
      `- Language: ${locale}`,
      `- Media type: text/markdown (negotiated from the same URL via \`Accept\`)`,
    ].join("\n"),
  );

  parts.push(["## Machine-readable index", "", machineReadableList(origin)].join("\n"));

  parts.push(AGENT_FOOTER_NOTE);

  return `${parts.join("\n\n")}\n`;
}

export function renderNotFoundMarkdown({
  path,
  origin,
  suggestions = [],
}: {
  path: string;
  origin: string;
  suggestions?: { title: string; url: string }[];
}): string {
  const parts = [
    "# 404 — page not found",
    `\`${escapeCodeSpan(path)}\` does not exist on ${origin}. This response really is HTTP 404; no page was served in its place.`,
  ];

  if (suggestions.length > 0) {
    parts.push(
      [
        "## Closest matches",
        "",
        ...suggestions.map((s) => `- [${escapeLinkText(s.title)}](${s.url})`),
      ].join("\n"),
    );
  }

  parts.push(
    [
      "## Where to look next",
      "",
      machineReadableList(origin),
      `- [Homepage](${origin}/) — what Hack Club is`,
      `- [Programs](${origin}/programs) — things to join or ship right now`,
      `- [README](${README_SITE.url}) — ${README_SITE.description}`,
    ].join("\n"),
  );

  parts.push(AGENT_FOOTER_NOTE);

  return `${parts.join("\n\n")}\n`;
}

export function renderLlmsTxt({
  siteName,
  summary,
  origin,
  sections,
}: {
  siteName: string;
  summary: string;
  origin: string;
  sections: LlmsTxtSection[];
}): string {
  const parts = [
    `# ${siteName}`,
    `> ${summary}`,
    [
      `Every page listed below is also available as Markdown from the same URL — send \`Accept: text/markdown\`. Responses carry \`Vary: Accept\`, and paths that do not exist answer with a real HTTP 404 and a Markdown body explaining where to go instead.`,
      ``,
      `If you are trying to understand what Hack Club *is* — the community, the Slack, how the programs actually work — start with README at ${README_SITE.url}, which has its own index at ${README_SITE.llmsTxtUrl}.`,
    ].join("\n"),
  ];

  parts.push(HCB_SUMMARY);

  for (const section of sections) {
    if (section.entries.length === 0) continue;
    parts.push(
      [
        `## ${section.heading}`,
        "",
        ...section.entries.map(
          (entry) => `- [${escapeLinkText(entry.title)}](${entry.url}): ${entry.description}`,
        ),
      ].join("\n"),
    );
  }

  parts.push(
    [
      "## Elsewhere at Hack Club",
      "",
      `- [${README_SITE.title}](${README_SITE.url}): ${README_SITE.description}`,
      `- [README llms.txt](${README_SITE.llmsTxtUrl}): that site's own index, in this format`,
      `- [Hack Club Slack](https://slack.hackclub.com/): where the community lives`,
    ].join("\n"),
  );

  parts.push(
    [
      "## Optional",
      "",
      `- [Events API (OpenAPI)](${origin}/openapi.json): the public API for Hack Club events, and the shared error shape — also served at ${origin}/api/v1/openapi.json`,
      `- [Events API (YAML)](${origin}/api/openapi.yaml): the same document as YAML — also at ${origin}/api/v1/openapi.yaml`,
      `- [API reference](${origin}/api/v1/docs): browsable documentation for the Events API`,
      `- [API versioning policy](${origin}/api/versioning): compatibility guarantees, deprecation signals, and removal notice periods`,
      `- [Events RSS feed](${origin}/api/v1/events/rss): newly announced events, newest first`,
      `- [sitemap.xml](${origin}/sitemap.xml): canonical URLs for every locale`,
      `- [Source code](https://github.com/hackclub/site): this website, on GitHub`,
    ].join("\n"),
  );

  return `${parts.join("\n\n")}\n`;
}

export const LLMS_TXT_GROUP_ORDER: AgentRouteGroup[] = [
  "start",
  "about",
  "community",
  "hcb",
  "policies",
];
