import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
  ExternalLink,
  Instagram
} from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

export const ContactSection: React.FC = () => {
  const openNavigation = () => {
    window.open(CONTACT_INFO.mapsLocationUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-12 lg:py-16 bg-[#fafaf9] dark:bg-[#121212] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Ziyaret & İrtibat
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            İletişim ve Yol Tarifi
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            {CONTACT_INFO.foundationName} merkezimizi ziyaret edebilir veya bizimle irtibata geçebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto">
          {/* WhatsApp CTA */}
          <a
            href={CONTACT_INFO.whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-[#780202] hover:bg-[#5a0101] text-white shadow-xs transition-all active:scale-[0.99] group"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="block text-xs font-medium text-white/80">Hızlı Yanıt</span>
              <span className="block text-sm font-bold">WhatsApp İletişim</span>
            </div>
          </a>

          {/* Direct Phone Call */}
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-[#1c1c1e] border border-[#e7e5e4] dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 hover:border-[#780202] dark:hover:border-neutral-600 transition-colors shadow-2xs"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fafaf9] dark:bg-neutral-800 text-[#780202] dark:text-neutral-300 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs text-neutral-500 dark:text-neutral-400">Telefon</span>
              <span className="block text-sm font-bold font-mono">{CONTACT_INFO.phone}</span>
            </div>
          </a>

          {/* Instagram Link */}
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-[#1c1c1e] border border-[#e7e5e4] dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 hover:border-[#780202] dark:hover:border-neutral-600 transition-colors shadow-2xs"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fafaf9] dark:bg-neutral-800 text-[#780202] dark:text-neutral-300 flex items-center justify-center shrink-0">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs text-neutral-500 dark:text-neutral-400">Instagram</span>
              <span className="block text-sm font-bold">{CONTACT_INFO.instagramHandle}</span>
            </div>
          </a>

          {/* Directions Button */}
          <button
            onClick={openNavigation}
            className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-[#1c1c1e] border border-[#e7e5e4] dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 hover:border-[#780202] dark:hover:border-neutral-600 transition-colors shadow-2xs text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fafaf9] dark:bg-neutral-800 text-[#780202] dark:text-neutral-300 flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs text-neutral-500 dark:text-neutral-400">Haritada Aç</span>
              <span className="block text-sm font-bold flex items-center gap-1">
                <span>Google Haritalar</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </span>
            </div>
          </button>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-[#1c1c1e] rounded-3xl overflow-hidden border border-[#e7e5e4] dark:border-neutral-800 shadow-xs">
            <div className="p-4 border-b border-[#e7e5e4] dark:border-neutral-800 flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#780202]" />
                {CONTACT_INFO.foundationName} Haritası
              </span>
              <a
                href={CONTACT_INFO.mapsLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#780202] dark:text-neutral-300 font-semibold hover:underline flex items-center gap-1"
              >
                <span>Google Haritalarda Aç</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="aspect-16/11 w-full bg-[#fafaf9] dark:bg-neutral-800 relative">
              <iframe
                src={CONTACT_INFO.mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Onyedi Eylül Kültür Eğitim Vakfı Konumu"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#1c1c1e] rounded-3xl p-6 sm:p-8 border border-[#e7e5e4] dark:border-neutral-800 space-y-5 text-xs">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
              İletişim Bilgileri
            </h3>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#780202] dark:text-neutral-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-0.5">
                  Açık Adres
                </span>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#e7e5e4] dark:border-neutral-800">
              <Mail className="w-4 h-4 text-[#780202] dark:text-neutral-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-0.5">
                  E-Posta
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#780202] dark:text-neutral-300 hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#e7e5e4] dark:border-neutral-800">
              <Phone className="w-4 h-4 text-[#780202] dark:text-neutral-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-0.5">
                  İletişim Hattı
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phoneTel}`}
                  className="font-mono text-neutral-800 dark:text-neutral-200 hover:underline"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#e7e5e4] dark:border-neutral-800">
              <Instagram className="w-4 h-4 text-[#780202] dark:text-neutral-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-0.5">
                  Instagram Hesabı
                </span>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#780202] dark:text-neutral-300 hover:underline font-medium"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
