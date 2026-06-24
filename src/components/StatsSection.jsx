import { useLanguage } from '../context/LanguageContext';

const StatsSection = () => {
  const { t } = useLanguage();

  const stats = [
    { value: '2000+', label: t('hero_badge_est') },
    { value: '52+', label: t('hero_badge_corporate') },
    { value: '22,500+', label: t('hero_badge_hours') },
    { value: '4.8★', label: t('hero_badge_reviews') },
  ];

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[2rem] border border-line bg-white/70 p-6 text-center shadow-soft backdrop-blur-xl transition hover:shadow-md">
              <p className="text-3xl font-bold text-text mb-2">{stat.value}</p>
              <p className="text-sm text-muted leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
