// Some program banners are nearly the same brightness as the card's text, which
// makes the card unreadable. These helpers spot that case so the card can put a
// scrim between the banner and the text. Banners that already contrast are left alone.

const DARK_SCRIM = "rgba(0, 0, 0, 0.85)";
const LIGHT_SCRIM = "rgba(255, 255, 255, 0.85)";

// A pixel "washes out" the text below this contrast ratio...
const MIN_PIXEL_CONTRAST = 2;
// ...and the banner gets a scrim when more than this share of it does.
const MAX_WASHED_OUT_SHARE = 0.75;

type Rgb = [number, number, number];

function parseHex(color: string): Rgb | null {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!match) return null;
  const hex = match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

function luminance([r, g, b]: Rgb): number {
  const [lr, lg, lb] = [r, g, b].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrast(a: number, b: number): number {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** `pixels` is RGBA data from a downscaled copy of the banner. */
export function bannerScrim(textColor: string, pixels: Uint8ClampedArray): string | null {
  const text = parseHex(textColor);
  if (!text) return null;
  const textLuminance = luminance(text);

  let opaque = 0;
  let washedOut = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    opaque += 1;
    const pixel = luminance([pixels[i], pixels[i + 1], pixels[i + 2]]);
    if (contrast(textLuminance, pixel) < MIN_PIXEL_CONTRAST) washedOut += 1;
  }
  if (opaque === 0 || washedOut / opaque <= MAX_WASHED_OUT_SHARE) return null;

  // Darken behind light text, lighten behind dark text.
  return contrast(textLuminance, 0) > contrast(textLuminance, 1) ? DARK_SCRIM : LIGHT_SCRIM;
}

/** Accent colors picked for the bare banner can vanish once it is scrimmed. */
export function accentOnScrim(accent: string, textColor: string, scrim: string | null): string {
  const rgb = parseHex(accent);
  if (!scrim || !rgb) return accent;
  const behind = scrim === DARK_SCRIM ? 0 : 1;
  return contrast(luminance(rgb), behind) < 3 ? textColor : accent;
}
