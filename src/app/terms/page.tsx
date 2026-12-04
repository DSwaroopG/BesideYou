import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-page";
import { PageBreadcrumb } from "@/components/structured-data";
import { terms } from "@/content/terms";

// Draft terms (content/terms.ts). Kept out of search results until the [bracketed] facts are filled
// in and Subham approves the text; then pass `true` (or drop the last argument).
export const metadata = pageMetadata(terms.meta.title, terms.meta.description, "/terms", false);

export default function TermsPage() {
 return <>
  <PageBreadcrumb name={terms.title} path="/terms" />
  <LegalPage title={terms.title} updated={terms.updated} summary={terms.summary} sections={terms.sections} contact={terms.contact} />
 </>;
}
