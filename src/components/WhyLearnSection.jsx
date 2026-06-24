import { useLanguage } from '../context/LanguageContext';

const WhyLearnSection = () => {
  const { t } = useLanguage();

  const audiences = [
    {
      key: 'student',
      points: ['why_student_1', 'why_student_2', 'why_student_3', 'why_student_4'],
      icon: '👨‍🎓',
    },
    {
      key: 'it',
      points: ['why_it_1', 'why_it_2', 'why_it_3', 'why_it_4'],
      icon: '💻',
    },
    {
      key: 'housewife',
      points: ['why_housewife_1', 'why_housewife_2', 'why_housewife_3', 'why_housewife_4'],
      icon: '👩‍🏫',
    },
    {
      key: 'business',
      points: ['why_business_1', 'why_business_2', 'why_business_3'],
      icon: '💼',
    },
    {
      key: 'teacher',
      points: ['why_teacher_1', 'why_teacher_2', 'why_teacher_3'],
      icon: '🧑‍🏫',
    },
    {
      key: 'traveller',
      points: ['why_traveller_1', 'why_traveller_2', 'why_traveller_3'],
      icon: '✈️',
    },
  ];

  return (
    <section id="why" className="py-20 bg-slate-950/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-4">
            {t('why_label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mb-4">
            {t('why_title')}
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">
            {t('why_subtitle')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <div key={audience.key} className="rounded-[2rem] border border-line bg-white/85 p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-3xl">
                {audience.icon}
              </div>
              <h3 className="text-xl font-semibold text-text mb-4">{t(`why_${audience.key}`)}</h3>
              <ul className="space-y-3 text-muted">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 text-primary">•</span>
                    <p className="leading-relaxed">{t(point)}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyLearnSection;
