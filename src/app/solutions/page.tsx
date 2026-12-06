import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { examples } from "@/content/who-we-work-with";
import aiPoster from "../../../public/who/home-ai-and-data.webp";
import studioPoster from "../../../public/who/home-software-studios.webp";
import itPoster from "../../../public/who/home-managed-it.webp";
import servicePoster from "../../../public/who/home-b2b-service.webp";
import { pageMetadata } from "@/lib/metadata";
import { PageBreadcrumb, ServiceData } from "@/components/structured-data";
import { PageIntro } from "@/components/structure";
import { ScrollReveal } from "@/components/scroll-reveal";
import { firstEmail, intro, keep, meta, offer, provide, solutions, who } from "@/content/solutions";
import { SolutionCards } from "@/components/solution-cards";
import { FirstEmail } from "@/components/first-email";
import "./solutions.css";

// The four people from Who We Help, each linking to their chapter there.
const PEOPLE = { "ai-and-data": aiPoster, "software-studios": studioPoster, "managed-it": itPoster, "b2b-service": servicePoster } as const;

export const metadata = pageMetadata(meta.title, meta.description, "/solutions", true);

// .sl-rv marks a scroll-in reveal (ScrollReveal + solutions.css).
function SectionHead({ eyebrow, title, id, wide = false }: { eyebrow: string; title: string; id: string; wide?: boolean }) {
 return <div className={`${wide ? "by-span8" : "by-span5"} sl-rv sl-rise`}><p className="by-eyebrow">{eyebrow}</p><h2 id={id} style={{ marginTop: 8 }}>{title}</h2></div>;
}

export default function SolutionsPage() {
 return <>
  <PageBreadcrumb name="What you get" path="/solutions" /><ServiceData />
  <ScrollReveal selector=".sl-rv" />
  <PageIntro label={intro.label} muted={intro.muted} title={intro.title} />

  {/* The six parts as short cards; the detail opens on tap (components/solution-cards.tsx). */}
  <section className="by-section" aria-labelledby="sl-system-title">
   <div className="by-grid sl-head"><SectionHead eyebrow={solutions.eyebrow} title={solutions.title} id="sl-system-title" wide /></div>
   <SolutionCards />
   <Link className="by-text-link sl-rv sl-rise" href="/how-it-works">{solutions.link}<span aria-hidden="true">↗</span></Link>
  </section>

  {/* Try it: the first email for the visitor's own kind of firm and buyer (example only). */}
  <section className="by-section" aria-labelledby="sl-try-title">
   <div className="by-grid sl-head"><SectionHead eyebrow={firstEmail.eyebrow} title={firstEmail.title} id="sl-try-title" wide /></div>
   <div className="sl-rv sl-rise"><FirstEmail /></div>
  </section>

  <section className="by-section by-grid sl-offer" aria-labelledby="sl-offer-title">
   <div className="sl-offer-copy sl-rv sl-rise"><p className="by-eyebrow">{offer.eyebrow}</p><h2 id="sl-offer-title" style={{ marginTop: 8 }}>{offer.title}</h2><Link className="by-text-link" href="/why-besideyou">{offer.link}<span aria-hidden="true">↗</span></Link></div>
   {/* How a month is billed: shapes only, no amounts (no prices on the site). */}
   <figure className="sl-bill sl-rv sl-rise" aria-labelledby="sl-bill-title">
    <figcaption className="sl-bill-head"><span id="sl-bill-title">{offer.bill.title}</span><span className="sl-bill-tag">{offer.bill.tag}</span></figcaption>
    <ol className="sl-bill-months">{offer.bill.months.map((month, k) => <li key={month.label} data-empty={month.parts.length === 0} style={{ "--k": k } as CSSProperties}>
     <p className="sl-bill-label">{month.label}</p>
     <div className="sl-bill-bar" aria-hidden="true">{month.parts.length ? month.parts.map((part, i) => <i className={`sl-bill-${part}`} style={{ "--i": i } as CSSProperties} key={i} />) : <i className="sl-bill-zero">0</i>}</div>
     <p className="sl-bill-note">{month.note}</p>
    </li>)}</ol>
    <p className="sl-bill-legend" aria-hidden="true"><span><i className="sl-bill-setup" />{offer.bill.legend.setup}</span><span><i className="sl-bill-base" />{offer.bill.legend.base}</span><span><i className="sl-bill-call" />{offer.bill.legend.call}</span></p>
   </figure>
  </section>

  {/* 24.7: the "Who it's for" section became one line pointing to Who We Help. */}
  <section className="by-section sl-people" aria-label="Who we help">
   <ul className="sl-people-list">{examples.map((example, k) => <li className="sl-rv sl-rise" style={{ "--k": k } as CSSProperties} key={example.id}><Link href={`/who-we-help#${example.id}`}>
    <span className="sl-people-photo"><Image src={PEOPLE[example.id]} alt="" sizes="(max-width: 767px) 45vw, 22vw" /></span>
    <span className="sl-people-name"><span className="sl-people-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>{example.name}<span aria-hidden="true">↗</span></span>
   </Link></li>)}</ul>
   <Link className="by-text-link sl-rv sl-rise" href="/who-we-help">{who.link}<span aria-hidden="true">↗</span></Link>
  </section>

  <section className="by-section by-grid sl-trade" aria-label="Your part and what you keep">
   <div className="sl-half sl-rv sl-rise">
    <p className="by-eyebrow">{provide.eyebrow}</p><h2 style={{ marginTop: 8 }}>{provide.title}</h2>
    <ol className="sl-provide">{provide.items.map((item, k) => <li key={item}><span aria-hidden="true">{String(k + 1).padStart(2, "0")}</span><span className="by-hl">{item}</span></li>)}</ol>
   </div>
   <div className="sl-half sl-rv sl-rise">
    <p className="by-eyebrow">{keep.eyebrow}</p><h2 style={{ marginTop: 8 }}>{keep.title}</h2>
    <p className="sl-keep">{keep.line}</p>
   </div>
  </section>

 </>;
}
