import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-page";
import { PageBreadcrumb } from "@/components/structured-data";
import { privacy } from "@/content/privacy";

// Draft policy (content/privacy.ts). Kept out of search results until the [bracketed] facts are
// filled in and Subham approves the text; then pass `true` (or drop the last argument).
export const metadata = pageMetadata(privacy.meta.title, privacy.meta.description, "/privacy", false);

export default function PrivacyPage() {
 return <>
  <PageBreadcrumb name={privacy.title} path="/privacy" />
  <LegalPage title={privacy.title} updated={privacy.updated} summary={privacy.summary} sections={privacy.sections} contact={privacy.contact} />
 </>;
}
