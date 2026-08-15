import { ImageResponse } from "next/og";
import { OgImageContent } from "@/lib/og-image-content";

export const alt = "Zenith Home Hub | Distinctive Homes, Trusted Guidance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(<OgImageContent />, { ...size });
}
