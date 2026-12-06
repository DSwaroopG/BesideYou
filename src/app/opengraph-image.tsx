import { shareImage, shareSize, shareType } from "@/og/share-image";

// The picture shown when this page is shared (design in src/og/share-image.tsx).
export const alt = "BesideYou: we book qualified sales calls with your buyers, and the system that does it stays yours. From month two: no qualified calls, no base fee";
export const size = shareSize;
export const contentType = shareType;

export default function Image() {
 return shareImage({ label: "Pay Per Qualified Call", title: "We book qualified sales calls with your buyers. The system that does it stays yours.", line: "From month two: no qualified calls, no base fee." });
}
