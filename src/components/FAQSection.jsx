import { useLanguage } from '../context/LanguageContext';

const FAQSection = () => {
  const { t } = useLanguage();
  const faqs = [
    {
      question: t('faq_q1'),
      answer: t('faq_a1'),
    },
    {
      question: t('faq_q2'),
      answer: t('faq_a2'),
    },
    {
      question: t('faq_q3'),
      answer: t('faq_a3'),
    },
  ];

  return (
    <section id="faq" className="py-20 bg-slate-950/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-4">
            {t('faq_label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight">
            {t('faq_title')}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted leading-relaxed">
            {t('faq_subtitle')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((item) => (
            <details key={item.question} className="group rounded-[2rem] border border-line bg-white/75 p-6 shadow-soft open:border-primary/20 open:bg-white transition">
              <summary className="cursor-pointer list-none text-lg font-semibold text-text flex items-center justify-between gap-3">
                {item.question}
                <span className="text-primary text-xl font-bold">+</span>
              </summary>
              <p className="mt-4 text-muted leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
