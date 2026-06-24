import { useLanguage } from '../context/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">{t('contact_title')}</h2>
          <div className="w-16 h-1 bg-red-700 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">{t('contact_subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          <div className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition text-center border-t-4 border-red-700">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{t('contact_phone')}</h3>
            <p className="text-gray-600 text-sm font-medium">+91-80-41234567</p>
            <p className="text-gray-600 text-sm font-medium">+91-98765-43210</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition text-center border-t-4 border-red-700">
            <div className="text-5xl mb-4">✉️</div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{t('contact_email')}</h3>
            <p className="text-gray-600 text-sm font-medium">info@snrc.co.in</p>
            <p className="text-gray-600 text-sm font-medium">hello@snrc.co.in</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition text-center border-t-4 border-red-700">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{t('contact_address')}</h3>
            <p className="text-gray-600 text-sm font-medium">{t('contact_address_value')}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg shadow max-w-2xl mx-auto mb-12 border-t-4 border-red-700">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">{t('contact_hours')}</h3>
          <p className="text-gray-700 text-center text-lg font-medium">{t('contact_hours_value')}</p>
        </div>

        <div className="text-center">
          <button className="bg-red-700 text-white px-12 py-4 rounded font-bold hover:bg-red-800 transition min-h-[44px] text-lg">
            {t('contact_cta')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
