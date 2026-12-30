import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { productsIntro } from "@/content/products";

// The page's own heading, so the share card can't fall behind it.
export const alt = productsIntro;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage(productsIntro, "Products · acceleret.com");
}
