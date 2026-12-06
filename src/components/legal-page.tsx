import { Fragment, type ReactNode } from "react";
import type { LegalBlock, LegalSection } from "@/content/legal";
import { LegalTocSpy } from "@/components/legal-toc-spy";

// Long-form layout for /privacy (and /terms once its text exists): title, last-updated date, a short
// plain-words summary, a contents list, then numbered sections. Text in [square brackets] marks a
// fact still to be filled in and is highlighted so it cannot pass for final. Email addresses become links.
function withTodos(text: string): ReactNode {
 const parts = text.split(/(\[[^\]]+\]|[\w.+-]+@[\w-]+\.[\w.]+\w)/g);
 return parts.map((part, k) => {
  if (part.startsWith("[") && part.endsWith("]")) return <mark className="lg-todo" key={k}>{part}</mark>;
  if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) return <a href={`mailto:${part}`} key={k}>{part}</a>;
  return <Fragment key={k}>{part}</Fragment>;
 });
}

function Block({ block }: { block: LegalBlock }) {
 if (typeof block === "string") {
  // "**Lead.** rest" sets the lead in bold.
  const lead = block.match(/^\*\*(.+?)\*\* ?([\s\S]*)$/);
  return lead ? <p><strong>{lead[1]}</strong> {withTodos(lead[2])}</p> : <p>{withTodos(block)}</p>;
 }
 return <ul>{block.list.map(item => <li key={item}>{withTodos(item)}</li>)}</ul>;
}

export function LegalPage({ title, updated, summary, sections, contact }: { title: string; updated: string; summary: readonly string[]; sections: readonly LegalSection[]; contact: string }) {
 return <article className="lg">
  <header className="lg-head">
   <p className="by-eyebrow">Legal</p>
   <h1>{title}</h1>
   <p className="lg-updated">Last updated <time>{updated}</time></p>
  </header>
  <div className="lg-layout">
   <nav className="lg-toc" aria-label="On this page">
    <p className="lg-toc-label">On this page</p><LegalTocSpy />
    <ol>{sections.map((section, k) => <li key={section.id}><a href={`#${section.id}`}><span>{String(k + 1).padStart(2, "0")}</span>{section.title}</a></li>)}</ol>
   </nav>
   <div className="lg-body">
    <section className="lg-summary" aria-labelledby="lg-summary-title">
     <h2 id="lg-summary-title">The short version</h2>
     <ul>{summary.map(line => <li key={line}>{withTodos(line)}</li>)}</ul>
    </section>
    {sections.map((section, k) => <section className="lg-section" id={section.id} aria-labelledby={`${section.id}-title`} key={section.id}>
     <h2 id={`${section.id}-title`}><span aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>{section.title}</h2>
     {section.body.map((block, i) => <Block block={block} key={i} />)}
    </section>)}
    <p className="lg-contact">{withTodos(contact)}</p>
   </div>
  </div>
 </article>;
}
