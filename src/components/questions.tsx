import { questions } from "@/content/pilot";
import { MoreQuestions } from "@/components/more-questions";

// FAQ list: numbered, one answer open at a time (details name=, native), the first open so the
// format is obvious. With phoneLimit, phones show the first few questions and a "More questions" button for
// the rest (components/more-questions.tsx). Without JavaScript, and on larger screens, all show.
export function Questions({ items = questions, itemClassName, phoneLimit }: { items?: ReadonlyArray<{ question: string; answer: string }>; itemClassName?: string; phoneLimit?: number }) {
  const extra = phoneLimit && items.length > phoneLimit + 1 ? items.length - phoneLimit : 0;
  return <div className="by-questions">
    {items.map((item, k) => <details name="by-faq" open={k === 0} className={[itemClassName, extra && k >= phoneLimit! ? "by-q-extra" : ""].filter(Boolean).join(" ") || undefined} key={item.question}><summary><b className="by-q-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</b><span className="by-q-text">{item.question}</span><span className="by-q-icon" aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}
    {extra > 0 && <MoreQuestions count={extra} />}
  </div>;
}
