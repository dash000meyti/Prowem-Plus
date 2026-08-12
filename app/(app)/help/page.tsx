import { getHelpFaqs } from "@/lib/api/feedback";

export default async function HelpPage() {
  const faqs = await getHelpFaqs();

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-prowem-accent">
        Help Center
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-wide">EVENT CARE HELP</h1>
      <p className="mt-3 max-w-2xl text-sm text-prowem-muted">
        Quick answers for organizers using readiness, live control and support
        escalation.
      </p>

      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <article
            key={faq.id}
            className="border border-prowem-border bg-prowem-surface p-5"
          >
            <h2 className="font-display text-2xl tracking-wide">{faq.question}</h2>
            <p className="mt-3 text-sm leading-relaxed text-prowem-muted">{faq.answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
