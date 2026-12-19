import type { ReactNode } from "react";

export const richTags = {
  p: (chunks: ReactNode) => <p>{chunks}</p>,
  b: (chunks: ReactNode) => <strong>{chunks}</strong>,
  i: (chunks: ReactNode) => <i>{chunks}</i>,
  line: (chunks: ReactNode) => <span>{chunks}</span>,
  nowrap: (chunks: ReactNode) => <span className="whitespace-nowrap">{chunks}</span>,
};

export function links<Name extends string>(hrefs: Record<Name, string>) {
  return Object.fromEntries(
    Object.entries<string>(hrefs).map(([name, href]) => [
      name,
      (chunks: ReactNode) =>
        /^https?:\/\//.test(href) ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {chunks}
          </a>
        ) : (
          <a href={href}>{chunks}</a>
        ),
    ]),
  ) as Record<Name, (chunks: ReactNode) => ReactNode>;
}
