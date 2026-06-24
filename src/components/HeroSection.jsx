import { useLanguage } from '../context/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();

  const heroStats = [
    { label: t('hero_badge_est'), value: 'Since 2000' },
    { label: t('hero_badge_corporate'), value: '52+' },
    { label: t('hero_badge_hours'), value: '22,500+' },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-20">
      <div className="pointer-events-none absolute left-[-10%] top-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              {t('hero_badge_reviews')}
            </p>
            <h1 className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text">
              {t('hero_title')}
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t('hero_subtitle')}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              {t('hero_tagline')}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition"
              >
                {t('hero_cta_primary')}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-6 py-3.5 text-base font-semibold text-text shadow-sm hover:border-primary hover:text-primary transition"
              >
                {t('hero_cta_secondary')}
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-[2rem] border border-line bg-white/80 p-5 shadow-soft backdrop-blur-xl text-center">
                  <p className="text-2xl font-semibold text-text">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-line bg-white/75 p-8 shadow-soft backdrop-blur-xl">
            <div className="rounded-[1.75rem] border border-line bg-gradient-to-b from-white to-slate-100 p-6 shadow-lg">
              <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">Contact</p>
              <h2 className="text-2xl font-bold text-text mb-4">Book a Free Demo</h2>
              <p className="text-muted leading-relaxed mb-6">
                Speak with our counselor and get tailored JLPT / NAT guidance for your level.
              </p>
              <a
                href="tel:+918904390300"
                className="block rounded-2xl bg-primary text-white px-5 py-4 text-center font-semibold shadow-lg shadow-primary/20 hover:bg-primary-dark transition"
              >
                +91 89043 90300
              </a>
            </div>

            <div className="mt-8 rounded-[1.75rem] border border-line bg-white p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-muted font-semibold mb-3">Popular Courses</p>
              <ul className="space-y-3 text-sm text-text">
                <li className="rounded-2xl bg-slate-50 p-3">JLPT N5 to N1</li>
                <li className="rounded-2xl bg-slate-50 p-3">Business Japanese</li>
                <li className="rounded-2xl bg-slate-50 p-3">Cultural Immersion</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
