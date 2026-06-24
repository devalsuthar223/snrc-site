import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">SNRC®</h4>
            <p className="text-sm text-gray-400">Sakuraa Nihongo Resource Centre</p>
            <p className="text-sm text-gray-400 mt-3 leading-relaxed">{t('footer_trademark')}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-gray-400 hover:text-red-500 transition">JLPT Courses</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 transition">Corporate Training</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 transition">Translation Services</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:info@snrc.co.in" className="text-gray-400 hover:text-red-500 transition">Email Us</a></li>
              <li><a href="tel:+918041234567" className="text-gray-400 hover:text-red-500 transition">Call Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-red-500 transition">Contact Info</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>{t('footer_copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
