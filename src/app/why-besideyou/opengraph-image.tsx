import { shareImage, shareSize, shareType } from "@/og/share-image";

// The picture shown when this page is shared (design in src/og/share-image.tsx).
export const alt = "Why BesideYou: your fee follows the calls that land";
export const size = shareSize;
export const contentType = shareType;

export default function Image() {
 return shareImage({ label: "Why BesideYou", title: "Your fee follows the calls that land.", line: "The system you pay for stays yours, during the work and after it." });
}
