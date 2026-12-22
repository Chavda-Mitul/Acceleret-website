import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { site } from "@/content/site";

// The page's own heading and CTA, so the share card can't fall behind them.
export const alt = site.ctaBand.heading;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage(site.ctaBand.heading, site.primaryCtaLong);
}
