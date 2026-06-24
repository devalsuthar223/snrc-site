import { useLanguage } from '../context/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="bg-white">
      <div className="bg-red-700 text-white py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.32em]">
            ★ {t('hero_badge_reviews')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 xl:grid-cols-[1.85fr_1fr] gap-10 items-start">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-red-700 font-semibold mb-5">SNRC Japanese Classes Bangalore</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-8">
              {t('hero_title')} {t('hero_subtitle')}
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mb-10">
              {t('hero_tagline')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-red-700 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-red-800 transition min-h-[48px] text-lg"
              >
                {t('hero_cta_primary')}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center border-2 border-red-700 text-red-700 px-8 py-4 rounded-2xl font-semibold hover:bg-red-50 transition min-h-[48px] text-lg"
              >
                {t('hero_cta_secondary')}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <p className="text-sm text-gray-500">Est. Since</p>
                <p className="text-lg font-semibold text-gray-900 mt-2">2000</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <p className="text-sm text-gray-500">Corporate Training</p>
                <p className="text-lg font-semibold text-gray-900 mt-2">Customized Programs</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <p className="text-sm text-gray-500">Flexible timings</p>
                <p className="text-lg font-semibold text-gray-900 mt-2">Weekdays & weekends</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-xl xl:sticky xl:top-24">
            <p className="text-sm uppercase tracking-[0.25em] text-red-700 font-semibold mb-3">Contact Us</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Book a Free Demo</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Speak with our counselor now and get the right JLPT / NAT guidance for your level.
            </p>
            <a
              href="tel:+918904390300"
              className="block w-full text-center bg-red-700 text-white rounded-2xl py-4 font-semibold hover:bg-red-800 transition mb-4"
            >
              +91 89043 90300
            </a>
            <div className="rounded-3xl bg-white border border-slate-200 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-2">Popular courses</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>JLPT N5 to N1</li>
                <li>NAT-TEST 5Q to 1Q</li>
                <li>Business Japanese</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
