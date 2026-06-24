import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white/80 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 mb-12">
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">SNRC®</h4>
            <p className="text-sm text-white/70">Sakuraa Nihongo Resource Centre</p>
            <p className="text-sm text-white/60 mt-4 leading-relaxed">{t('footer_trademark')}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white transition">{t('nav_services')}</a></li>
              <li><a href="#why" className="hover:text-white transition">{t('nav_why')}</a></li>
              <li><a href="#faq" className="hover:text-white transition">{t('nav_faq')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Courses</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><span className="hover:text-white transition">{t('svc_jlpt')}</span></li>
              <li><span className="hover:text-white transition">{t('svc_corporate')}</span></li>
              <li><span className="hover:text-white transition">{t('svc_cultural')}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="mailto:info@snrc.co.in" className="hover:text-white transition">info@snrc.co.in</a></li>
              <li><a href="tel:+918904390300" className="hover:text-white transition">+91 89043 90300</a></li>
              <li><a href="#contact" className="hover:text-white transition">{t('nav_contact')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p>{t('footer_copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
