import { useLanguage } from '../context/LanguageContext';

const TestimonialsSection = () => {
  const { t } = useLanguage();

  const testimonials = [
    { nameKey: 'testimonial_1_name', textKey: 'testimonial_1_text', rating: 5 },
    { nameKey: 'testimonial_2_name', textKey: 'testimonial_2_text', rating: 5 },
    { nameKey: 'testimonial_3_name', textKey: 'testimonial_3_text', rating: 5 },
    { nameKey: 'testimonial_4_name', textKey: 'testimonial_4_text', rating: 5 },
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-950/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="inline-flex rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary mb-4">
            {t('testimonials_label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mb-4">
            {t('testimonials_title')}
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">
            {t('testimonials_subtitle')}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft transition hover:shadow-md">
              <div className="mb-4 flex items-center gap-1 text-amber-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              <p className="text-text mb-6 leading-relaxed italic">“{t(testimonial.textKey)}”</p>
              <p className="font-semibold text-text">— {t(testimonial.nameKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
