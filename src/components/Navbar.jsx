import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const mainNavLinks = [
    { href: '#home', label: t('nav_home') },
    { href: '#services', label: t('nav_services') },
    { href: '#why', label: t('nav_why') },
    { href: '#faq', label: t('nav_faq') },
    { href: '#testimonials', label: t('nav_testimonials') },
    { href: '#contact', label: t('nav_contact') },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            <a href="#home" className="flex items-center gap-4 flex-shrink-0">
              <div className="rounded-3xl bg-primary/10 px-4 py-3 text-primary font-bold shadow-sm">
                SNRC
              </div>
              <div className="hidden md:flex flex-col leading-tight">
                <span className="text-sm font-semibold text-text">Sakuraa Nihongo Resource Centre</span>
                <span className="text-xs text-muted">Japanese Language Institute</span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-2 overflow-x-auto">
              {mainNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-muted hover:bg-primary/10 hover:text-primary transition"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>
              <a
                href="#contact"
                className="hidden md:inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:opacity-95 transition"
              >
                {t('hero_cta_primary')}
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white text-text shadow-sm"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-xl">
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-3">
            {mainNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-3xl px-4 py-3 text-base font-semibold text-text hover:bg-primary/10 transition"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-200">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
