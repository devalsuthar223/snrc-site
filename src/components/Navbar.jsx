import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const mainNavLinks = [
    { href: '#home', label: 'HOME' },
    { href: '#about', label: 'ABOUT', dropdown: true },
    { href: '#services', label: 'SERVICES', dropdown: true },
    { href: '#clients', label: 'CLIENTS', dropdown: true },
    { href: '#culture', label: 'JAPAN & CULTURE', dropdown: true },
    { href: '#careers', label: 'CAREERS' },
    { href: '#blog', label: 'BLOG' },
    { href: '#contact', label: 'CONTACT US' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-teal-700/95 backdrop-blur-md border-b border-teal-600 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            <a href="#home" className="flex items-center gap-3 flex-shrink-0">
              <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center border-4 border-amber-400 shadow-sm">
                <span className="text-lg font-bold text-amber-600">25</span>
              </div>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-white font-bold text-sm">Sakuraa Nihongo</span>
                <span className="text-amber-200 text-xs">Resource Centre®</span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-1 overflow-x-auto">
              {mainNavLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-200 hover:text-white px-3 py-2 text-sm font-medium transition whitespace-nowrap"
                >
                  [ {link.label} {link.dropdown && '▼'} ]
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 rounded-lg text-white hover:bg-teal-600 transition"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden mobile-menu-panel px-4 py-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {mainNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-100 hover:text-white py-3 px-3 rounded-lg text-base font-semibold transition"
              >
                {link.dropdown ? `${link.label} ▼` : link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-teal-600">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
