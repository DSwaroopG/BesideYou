import { shareImage, shareSize, shareType } from "@/og/share-image";

// The picture shown when this page is shared (design in src/og/share-image.tsx).
export const alt = "Plan your first calls with BesideYou";
export const size = shareSize;
export const contentType = shareType;

export default function Image() {
 return shareImage({ label: "Contact", title: "Let’s plan your first calls.", line: "Bring your hard questions. We reply within one business day." });
}
