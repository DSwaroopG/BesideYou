import { shareImage, shareSize, shareType } from "@/og/share-image";

// The picture shown when this page is shared (design in src/og/share-image.tsx).
export const alt = "Why BesideYou: no calls, no base fee";
export const size = shareSize;
export const contentType = shareType;

export default function Image() {
 return shareImage({ label: "Why BesideYou", title: "No calls, no base fee.", line: "From your second month, a month with no qualified calls costs you no base fee." });
}
