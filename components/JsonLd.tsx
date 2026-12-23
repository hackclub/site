import { serializeJsonLd } from "@/lib/hcb-json-ld";

/** Structured data for search engines and AI agents. Server-rendered so crawlers see it. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
