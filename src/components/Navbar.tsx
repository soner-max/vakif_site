import React, { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Calendar,
  Compass,
  Building,
  Image as ImageIcon,
  Sparkles,
  Phone,
  MessageCircle,
  Instagram
} from 'lucide-react';
import { CONTACT_INFO, LOGO_DAY, LOGO_DARK } from '../data/mockData';

export type NavigationTarget =
  | 'home'
  | 'corporate-about'
  | 'corporate-facilities'
  | 'lessons-schedule'
  | 'lessons-camps'
  | 'media-hatim'
  | 'media-announcements'
  | 'media-gallery'
  | 'media-quotes'
  | 'contact';

interface NavbarProps {
  currentTarget: NavigationTarget;
  onNavigate: (target: NavigationTarget) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTarget,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (target: NavigationTarget) => {
    onNavigate(target);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const currentLogo = isDarkMode ? LOGO_DARK : LOGO_DAY;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#121212]/95 backdrop-blur-md border-b border-[#e7e5e4] dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-8" ref={dropdownRef}>
            {/* Brand Wordmark */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group whitespace-nowrap shrink-0"
              aria-label="Onyedi Eylül Kültür Eğitim Vakfı Ana Sayfa"
            >
              <div className="w-12 h-12 flex items-center justify-center p-1 rounded-xl bg-[#fafaf9] dark:bg-[#1c1c1e] border border-[#e7e5e4] dark:border-neutral-800 shadow-2xs group-hover:border-[#780202] transition-colors">
                <img
                  src={currentLogo}
                  alt="Onyedi Eylül Kültür Eğitim Vakfı Logosu"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-sm sm:text-base font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                  ONYEDİ EYLÜL
                </span>
                <span className="block text-[11px] font-medium tracking-wider uppercase text-[#780202] dark:text-neutral-400 -mt-0.5">
                  Kültür Eğitim Vakfı
                </span>
              </div>
            </button>

            {/* Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              <button
                onClick={() => handleNavClick('home')}
                className={`hover:text-[#780202] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-2 ${
                  currentTarget === 'home'
                    ? 'text-[#780202] dark:text-white font-semibold'
                    : ''
                }`}
              >
                Ana Sayfa
              </button>

              {/* Kurumsal Dropdown */}
              <div className="relative">
                <button
                  onClick={() =>
                    setActiveDropdown(activeDropdown === 'corporate' ? null : 'corporate')
                  }
                  className="flex items-center gap-1 hover:text-[#780202] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
                  aria-expanded={activeDropdown === 'corporate'}
                >
                  <span>Kurumsal</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>

                {activeDropdown === 'corporate' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-[#1c1c1e] rounded-xl shadow-xl border border-[#e7e5e4] dark:border-neutral-800 py-2 z-50 animate-in fade-in slide-in-from-top-1">
                    <button
                      onClick={() => handleNavClick('corporate-about')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Hakkımızda
                    </button>
                    <button
                      onClick={() => handleNavClick('corporate-facilities')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Medreselerimiz
                    </button>
                  </div>
                )}
              </div>

              {/* Dersler & Etkinlikler Dropdown */}
              <div className="relative">
                <button
                  onClick={() =>
                    setActiveDropdown(activeDropdown === 'lessons' ? null : 'lessons')
                  }
                  className="flex items-center gap-1 hover:text-[#780202] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
                  aria-expanded={activeDropdown === 'lessons'}
                >
                  <span>Dersler & Etkinlikler</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>

                {activeDropdown === 'lessons' && (
                  <div className="absolute top-full left-0 mt-2 w-60 bg-white dark:bg-[#1c1c1e] rounded-xl shadow-xl border border-[#e7e5e4] dark:border-neutral-800 py-2 z-50">
                    <button
                      onClick={() => handleNavClick('lessons-schedule')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors flex items-center justify-between"
                    >
                      <span>Haftalık Ders Takvimi</span>
                      <Calendar className="w-4 h-4 text-[#780202] dark:text-neutral-400" />
                    </button>
                    <button
                      onClick={() => handleNavClick('lessons-camps')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Okuma Kampları & Programlar
                    </button>
                  </div>
                )}
              </div>

              {/* İlim & Medya Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'media' ? null : 'media')}
                  className="flex items-center gap-1 hover:text-[#780202] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
                  aria-expanded={activeDropdown === 'media'}
                >
                  <span>İlim & Medya</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>

                {activeDropdown === 'media' && (
                  <div className="absolute top-full left-0 mt-2 w-60 bg-white dark:bg-[#1c1c1e] rounded-xl shadow-xl border border-[#e7e5e4] dark:border-neutral-800 py-2 z-50">
                    <button
                      onClick={() => handleNavClick('media-hatim')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors flex items-center justify-between"
                    >
                      <span>Hatim Programı</span>
                      <Sparkles className="w-4 h-4 text-[#780202]" />
                    </button>
                    <button
                      onClick={() => handleNavClick('lessons-camps')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Okuma Kampları & Programlar
                    </button>
                    <button
                      onClick={() => handleNavClick('media-quotes')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors flex items-center justify-between"
                    >
                      <span>Görsel Vecizeler</span>
                      <Sparkles className="w-4 h-4 text-[#780202]" />
                    </button>
                    <button
                      onClick={() => handleNavClick('media-announcements')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Güncel Duyurular
                    </button>
                    <button
                      onClick={() => handleNavClick('media-gallery')}
                      className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-[#fafaf9] dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors"
                    >
                      Medresemiz ve Tesislerimiz
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavClick('contact')}
                className={`hover:text-[#780202] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-2 ${
                  currentTarget === 'contact'
                    ? 'text-[#780202] dark:text-white font-semibold'
                    : ''
                }`}
              >
                İletişim & Konum
              </button>
            </nav>

            {/* CTA & Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram sayfamız"
                className="hidden sm:flex p-2.5 rounded-lg text-neutral-600 dark:text-neutral-300 hover:text-[#780202] dark:hover:text-white hover:bg-[#fafaf9] dark:hover:bg-neutral-800 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <button
                onClick={onToggleDarkMode}
                aria-label={isDarkMode ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
                className="p-2.5 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 transition-colors"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-neutral-200" />
                ) : (
                  <Moon className="w-5 h-5 text-neutral-700" />
                )}
              </button>

              <button
                onClick={() => handleNavClick('lessons-schedule')}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#780202] hover:bg-[#5a0101] shadow-xs transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5 text-white" />
                <span>Haftalık Takvim</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2.5 rounded-lg text-neutral-700 dark:text-neutral-200 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobil Menü"
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in"
        >
          <div className="h-full bg-white dark:bg-[#1c1c1e] w-72 max-w-[280px] p-4 overflow-y-auto shadow-2xl flex flex-col justify-between border-l border-[#e7e5e4] dark:border-neutral-800 animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#e7e5e4] dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 flex items-center justify-center p-1 rounded-xl bg-[#fafaf9] dark:bg-neutral-800 border border-[#e7e5e4] dark:border-neutral-700">
                    <img
                      src={currentLogo}
                      alt="Vakıf Logosu"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-neutral-900 dark:text-neutral-100 leading-tight">
                      ONYEDİ EYLÜL
                    </span>
                    <span className="block text-[9px] font-medium tracking-wider uppercase text-[#780202] dark:text-neutral-400">
                      Kültür Eğitim Vakfı
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Menüyü kapat"
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="space-y-0.5">
                  <button
                    onClick={() => handleNavClick('home')}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-[#fafaf9] dark:hover:bg-neutral-800"
                  >
                    <span>Ana Sayfa</span>
                    <Compass className="w-3.5 h-3.5 text-[#780202]" />
                  </button>
                  <button
                    onClick={() => handleNavClick('lessons-schedule')}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-[#fafaf9] dark:hover:bg-neutral-800"
                  >
                    <span>Haftalık Ders Takvimi</span>
                    <Calendar className="w-3.5 h-3.5 text-[#780202]" />
                  </button>
                </div>

                <div className="border-t border-[#e7e5e4] dark:border-neutral-800 pt-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1 px-2.5">
                    Kurumsal
                  </div>
                  <div className="space-y-0.5">
                    <button
                      onClick={() => handleNavClick('corporate-about')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg"
                    >
                      Hakkımızda
                    </button>
                    <button
                      onClick={() => handleNavClick('corporate-facilities')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg leading-snug"
                    >
                      Medresemiz ve Tesislerimiz
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#e7e5e4] dark:border-neutral-800 pt-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1 px-2.5">
                    İlim & Medya
                  </div>
                  <div className="space-y-0.5">
                    <button
                      onClick={() => handleNavClick('media-hatim')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg flex items-center justify-between font-semibold text-[#780202] dark:text-neutral-100"
                    >
                      <span>Hatim Programı</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#780202]" />
                    </button>
                    <button
                      onClick={() => handleNavClick('lessons-camps')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg leading-snug"
                    >
                      Okuma Kampları & Programlar
                    </button>
                    <button
                      onClick={() => handleNavClick('media-quotes')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg flex items-center justify-between"
                    >
                      <span>Görsel Vecizeler</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#780202]" />
                    </button>
                    <button
                      onClick={() => handleNavClick('media-announcements')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg"
                    >
                      Güncel Duyurular
                    </button>
                    <button
                      onClick={() => handleNavClick('media-gallery')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg leading-snug"
                    >
                      Medresemiz ve Tesislerimiz
                    </button>
                    <button
                      onClick={() => handleNavClick('contact')}
                      className="w-full text-left px-2.5 py-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 hover:bg-[#fafaf9] dark:hover:bg-neutral-800 rounded-lg"
                    >
                      İletişim & Ulaşım
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#e7e5e4] dark:border-neutral-800 space-y-2">
              <a
                href={CONTACT_INFO.whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full h-10 rounded-xl bg-[#780202] hover:bg-[#5a0101] text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform px-2"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">WhatsApp: {CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                className="w-full h-9 rounded-xl bg-[#fafaf9] dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-750 text-neutral-800 dark:text-neutral-200 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors font-mono px-2"
              >
                <Phone className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                <span className="truncate">{CONTACT_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
