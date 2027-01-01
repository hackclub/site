"use client";

import { useEffect, useState } from "react";
import { bannerScrim } from "@/lib/banner-scrim";

const SAMPLE_SIZE = 32;

/** The scrim color a banner needs to keep `textColor` readable, or null. */
export function useBannerScrim(imageUrl: string | null, textColor: string): string | null {
  const [result, setResult] = useState<{ key: string; scrim: string | null } | null>(null);
  const key = `${imageUrl} ${textColor}`;

  useEffect(() => {
    if (!imageUrl) return;
    let cancelled = false;
    const probe = new window.Image();
    probe.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = SAMPLE_SIZE;
      canvas.height = SAMPLE_SIZE;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context || cancelled) return;
      context.drawImage(probe, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const { data } = context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      setResult({ key, scrim: bannerScrim(textColor, data) });
    };
    // Go through the image optimizer so the pixels are same-origin and readable.
    probe.src = `/_next/image?url=${encodeURIComponent(imageUrl)}&w=64&q=75`;
    return () => {
      cancelled = true;
    };
  }, [imageUrl, textColor, key]);

  return result?.key === key ? result.scrim : null;
}
