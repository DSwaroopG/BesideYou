import { shareImage, shareSize, shareType } from "@/og/share-image";

// The picture shown when this page is shared (design in src/og/share-image.tsx).
export const alt = "What you get from BesideYou: six things we build and run for you, and all six stay yours";
export const size = shareSize;
export const contentType = shareType;

export default function Image() {
 return shareImage({ label: "What you get", title: "Six things we build and run for you. All six stay yours.", line: "From month two: no qualified calls, no base fee." });
}
