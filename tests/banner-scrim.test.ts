import { describe, expect, test } from "bun:test";
import { accentOnScrim, bannerScrim } from "@/lib/banner-scrim";

const solid = (r: number, g: number, b: number, a = 255) =>
  new Uint8ClampedArray(Array.from({ length: 16 }, () => [r, g, b, a]).flat());

describe("bannerScrim", () => {
  test("darkens a pale banner behind light text", () => {
    expect(bannerScrim("#ffffff", solid(255, 255, 255))).toBe("rgba(0, 0, 0, 0.85)");
  });

  test("lightens a dark banner behind dark text", () => {
    expect(bannerScrim("#17171d", solid(10, 12, 13))).toBe("rgba(255, 255, 255, 0.85)");
  });

  test("leaves readable banners alone", () => {
    expect(bannerScrim("#fff", solid(20, 40, 60))).toBeNull();
    expect(bannerScrim("#000000", solid(240, 240, 240))).toBeNull();
  });

  test("ignores transparent pixels and non-hex text colors", () => {
    expect(bannerScrim("#ffffff", solid(255, 255, 255, 0))).toBeNull();
    expect(bannerScrim("var(--foreground)", solid(255, 255, 255))).toBeNull();
  });
});

describe("accentOnScrim", () => {
  test("falls back to the text color when the accent would vanish", () => {
    expect(accentOnScrim("#1e2327", "#ffffff", "rgba(0, 0, 0, 0.85)")).toBe("#ffffff");
  });

  test("keeps the accent otherwise", () => {
    expect(accentOnScrim("#ec3750", "#ffffff", "rgba(0, 0, 0, 0.85)")).toBe("#ec3750");
    expect(accentOnScrim("#1e2327", "#ffffff", null)).toBe("#1e2327");
  });
});
