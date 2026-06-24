import { useLanguage } from '../context/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-4">
            {t('contact_label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight mb-4">
            {t('contact_title')}
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted">
            {t('contact_subtitle')}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-text mb-6">{t('contact_form_title')}</h3>
            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="text" placeholder={t('contact_form_name')} className="w-full rounded-2xl border border-line bg-slate-50 px-4 py-4 text-text outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
                <input type="email" placeholder={t('contact_form_email')} className="w-full rounded-2xl border border-line bg-slate-50 px-4 py-4 text-text outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
              </div>
              <input type="tel" placeholder={t('contact_form_phone')} className="w-full rounded-2xl border border-line bg-slate-50 px-4 py-4 text-text outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
              <textarea rows="5" placeholder={t('contact_form_message')} className="w-full rounded-2xl border border-line bg-slate-50 px-4 py-4 text-text outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
              <button type="submit" className="w-full rounded-2xl bg-gradient-to-br from-primary to-secondary px-6 py-4 text-base font-semibold text-white shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition">
                {t('contact_cta')}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-muted font-semibold mb-3">{t('contact_phone')}</p>
              <p className="text-2xl font-semibold text-text mb-2">+91 89043 90300</p>
              <p className="text-muted">{t('contact_hours_value')}</p>
            </div>
            <div className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-muted font-semibold mb-3">{t('contact_email')}</p>
              <p className="text-2xl font-semibold text-text mb-2">info@snrc.co.in</p>
              <p className="text-muted">{t('contact_address_value')}</p>
            </div>
            <div className="rounded-[2rem] border border-line bg-white/80 p-8 shadow-soft backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-muted font-semibold mb-3">{t('contact_address')}</p>
              <p className="text-2xl font-semibold text-text mb-2">{t('contact_address_value')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
