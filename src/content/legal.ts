// Shared shape of the legal pages' content (content/privacy.ts, content/terms.ts), rendered by
// components/legal-page.tsx. A block is a paragraph ("**Lead.** rest" sets the lead in bold) or a
// bulleted list. Text in [square brackets] is a fact still to be filled in; the page highlights it.
export type LegalBlock = string | { list: readonly string[] };
export type LegalSection = { id: string; title: string; body: readonly LegalBlock[] };
