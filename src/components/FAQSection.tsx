import type { FAQ } from "@/data/pagesData";

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
  locale?: "en" | "es" | "pt" | "de";
}

export function FAQSection({
  faqs,
  title,
  subtitle,
  locale = "en",
}: FAQSectionProps) {
  if (faqs.length === 0) return null;

  const defaultTitles = {
    en: {
      title: "Frequently Asked Questions",
      subtitle: "Quick answers to common measurement and sizing questions.",
    },
    es: {
      title: "Preguntas Frecuentes",
      subtitle: "Respuestas rápidas a dudas comunes sobre medidas y conversiones.",
    },
    pt: {
      title: "Perguntas Frequentes",
      subtitle: "Respostas rápidas para dúvidas comuns sobre medidas e conversões.",
    },
    de: {
      title: "Häufig gestellte Fragen (FAQ)",
      subtitle: "Schnelle Antworten auf die wichtigsten Fragen zu Maßen und Umrechnungen.",
    },
  }[locale] || {
    title: "Frequently Asked Questions",
    subtitle: "Quick answers to common measurement and sizing questions.",
  };

  const finalTitle = title || defaultTitles.title;
  const finalSubtitle = subtitle !== undefined ? subtitle : defaultTitles.subtitle;

  return (
    <section className="mt-14 pt-8 border-t border-slate-200">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          {finalTitle}
        </h2>
        {finalSubtitle && (
          <p className="text-sm text-slate-500 mt-1">
            {finalSubtitle}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group rounded-xl border border-slate-200 bg-white shadow-2xs transition-all open:border-blue-200 open:shadow-xs"
          >
            <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-slate-900 font-semibold hover:bg-slate-50/80 transition-colors rounded-xl select-none">
              <span className="pr-4 text-sm sm:text-base">{faq.question}</span>
              <span className="shrink-0 text-slate-400 group-open:rotate-45 group-open:text-blue-600 transition-transform duration-200 text-xl font-light">
                +
              </span>
            </summary>
            <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100/60 mt-1">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
