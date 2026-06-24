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
    <section id="testimonials" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">{t('testimonials_title')}</h2>
          <div className="section-rule mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">{t('testimonials_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl transition hover:shadow-2xl border-l-4 border-red-700">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">“{t(testimonial.textKey)}”</p>
              <p className="font-bold text-gray-900 text-lg">— {t(testimonial.nameKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
