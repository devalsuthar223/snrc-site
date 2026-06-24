import { useLanguage } from '../context/LanguageContext';

const WhyLearnSection = () => {
  const { t } = useLanguage();

  const audiences = [
    {
      key: 'student',
      points: ['why_student_1', 'why_student_2', 'why_student_3', 'why_student_4'],
      icon: '👨‍🎓'
    },
    {
      key: 'it',
      points: ['why_it_1', 'why_it_2', 'why_it_3', 'why_it_4'],
      icon: '💻'
    },
    {
      key: 'housewife',
      points: ['why_housewife_1', 'why_housewife_2', 'why_housewife_3', 'why_housewife_4'],
      icon: '👩‍🏫'
    },
    {
      key: 'business',
      points: ['why_business_1', 'why_business_2', 'why_business_3'],
      icon: '💼'
    },
    {
      key: 'teacher',
      points: ['why_teacher_1', 'why_teacher_2', 'why_teacher_3'],
      icon: '🧑‍🏫'
    },
    {
      key: 'traveller',
      points: ['why_traveller_1', 'why_traveller_2', 'why_traveller_3'],
      icon: '✈️'
    },
  ];

  return (
    <section id="why" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">{t('why_title')}</h2>
          <div className="w-16 h-1 bg-red-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">{t('why_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((audience) => (
            <div key={audience.key} className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition border-l-4 border-red-700">
              <div className="text-5xl mb-4">{audience.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t(`why_${audience.key}`)}</h3>
              <ul className="space-y-3">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-red-700 font-bold mt-0.5 flex-shrink-0">▸</span>
                    <p className="text-gray-700 text-sm leading-relaxed">{t(point)}</p>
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
