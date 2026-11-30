import SIZES from "@/lib/imageSizes.json";

/** Intrinsic width/height for a public image, so <img> reserves space and does not shift layout. CSS still controls the display size. */
export function dims(src?: string): { width?: number; height?: number } {
  if (!src) return {};
  const key = src.split("?")[0];
  const s = (SIZES as unknown as Record<string, [number, number]>)[key];
  return s ? { width: s[0], height: s[1] } : {};
}
