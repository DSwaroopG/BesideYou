import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PageBreadcrumb } from "@/components/structured-data";
import { PageIntro } from "@/components/structure";
import { ScrollReveal } from "@/components/scroll-reveal";
import { OfferFlight } from "@/components/offer-flight";
import { CaseStudies } from "@/components/case-studies";
import { PillarArt, PILLAR_ART } from "@/components/pillar-art";
import { intro, meta, pillars } from "@/content/why-besideyou";
import "./offer.css";

// Why BesideYou: the circling-vs-landing flight story (accountability, shown), then the owner's five
// pillars minus the vision block (round 2 fix 23: philosophy, approach, execution, accountability),
// then real case studies once they exist. The closing call to action lives in the footer (fix 4). The flight scene is a prototype pending Subham's review.
export const metadata = pageMetadata(meta.title, meta.description, "/why-besideyou", true);

const num = (k: number) => String(k + 1).padStart(2, "0");

export default function WhyPage() {
 return <>
  <PageBreadcrumb name="Why BesideYou" path="/why-besideyou" />
  <ScrollReveal selector=".of-rv" />
  <PageIntro label={intro.label} title={intro.title} lead={intro.lead} below />

  <OfferFlight />

  <section className="by-section" aria-labelledby="of-pillars-title">
   <div className="by-grid"><div className="by-span5 of-rv of-rise"><p className="by-eyebrow">{pillars.eyebrow}</p><h2 id="of-pillars-title" style={{ marginTop: 8 }}>{pillars.title}</h2></div></div>
   <ol className="of-pillars">
    {pillars.items.map((item, k) => <li className="of-pillar of-rv" key={item.label}>
     <div className="of-pillar-side"><p className="of-pillar-label"><span>{num(k)}</span>{item.label}</p><PillarArt kind={PILLAR_ART[k]} /></div>
     <div className="of-pillar-body">
      <h3><span className="by-hl">{item.title}</span></h3>
      <p>{item.text}</p>
      {"link" in item && <Link className="by-text-link" href={item.link.href}>{item.link.label}<span aria-hidden="true">↗</span></Link>}
     </div>
    </li>)}
   </ol>
  </section>

  <CaseStudies rv="of-rv of-rise" />

 </>;
}
