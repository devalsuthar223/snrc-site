import { useLanguage } from '../context/LanguageContext';

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    { key: 'jlpt', icon: '📚' },
    { key: 'translation', icon: '🌐' },
    { key: 'etiquette', icon: '🤝' },
    { key: 'corporate', icon: '🏢' },
    { key: 'interpretation', icon: '🎤' },
    { key: 'cultural', icon: '🏯' },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">{t('services_title')}</h2>
          <div className="w-16 h-1 bg-red-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">{t('services_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.key} className="bg-white p-8 rounded-lg shadow hover:shadow-xl transition border-l-4 border-red-700">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t(`svc_${service.key}`)}</h3>
              <p className="text-gray-600 leading-relaxed">{t(`svc_${service.key}_desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
