import { useLanguage } from '../context/LanguageContext';

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    { key: 'jlpt', icon: '�' },
    { key: 'translation', icon: '🌐' },
    { key: 'etiquette', icon: '🤝' },
    { key: 'corporate', icon: '🏢' },
    { key: 'interpretation', icon: '🎤' },
    { key: 'cultural', icon: '🏯' },
  ];

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-4">
            {t('services_label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mb-4">
            {t('services_title')}
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">
            {t('services_subtitle')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.key} className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 text-3xl">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-text mb-3">{t(`svc_${service.key}`)}</h3>
              <p className="text-muted leading-relaxed">{t(`svc_${service.key}_desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
