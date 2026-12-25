export function getReferralFromSearch(search: string): string | null {
  const params = new URLSearchParams(search);
  return params.get("referral")?.trim() || params.get("tub_program")?.trim() || null;
}

export function getHcbRefFromSearch(search: string): string | null {
  const params = new URLSearchParams(search);
  return (
    params.get("ref")?.trim() ||
    params.get("referral")?.trim() ||
    params.get("tub_program")?.trim() ||
    null
  );
}

export function withHcbRef(href: string, ref: string | null): string {
  const trimmed = ref?.trim();
  if (!trimmed) return href;

  const url = new URL(href);
  if (!url.searchParams.has("ref")) {
    url.searchParams.set("ref", trimmed);
  }
  return url.toString();
}
