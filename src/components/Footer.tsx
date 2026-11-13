import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Instagram } from 'lucide-react';
import { CONTACT_INFO, LOGO_DARK } from '../data/mockData';
import { NavigationTarget } from './Navbar';

interface FooterProps {
  onNavigate: (target: NavigationTarget) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#121212] text-neutral-300 border-t border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center p-1 rounded-xl bg-neutral-900 border border-neutral-800">
                <img
                  src={LOGO_DARK}
                  alt="Onyedi Eylül Kültür Eğitim Vakfı Logosu"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-base sm:text-lg font-bold tracking-tight text-white">
                  {CONTACT_INFO.foundationName}
                </span>
                <span className="block text-[11px] font-medium tracking-wider uppercase text-neutral-400 -mt-0.5">
                  Manevi İlimler & Medreseler
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Risale-i Nur Külliyatı tefsirleri rehberliğinde akıl ve kalbi birleştiren,
              tahkikî imanın neşrine ve ahlak-ı İslamiye terbiyesine vakfedilmiş ilim ve irfan ocağı.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-neutral-400">
              <span className="font-mono text-neutral-300">T.C. Vakıflar Genel Müdürlüğü</span>
              <span aria-hidden="true">·</span>
              <span>Kayıtlı Hayır Vakfı</span>
            </div>
          </div>

          {/* Kurumsal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Kurumsal
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('corporate-about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hakkımızda
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('corporate-facilities')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Medresemiz ve Tesislerimiz
                </button>
              </li>
            </ul>
          </div>

          {/* Dersler & Medya */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Dersler & Medya
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('lessons-schedule')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Haftalık Ders Takvimi
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('lessons-camps')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Okuma Kampları & Programlar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('media-quotes')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Görsel Vecize Kartları
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('media-announcements')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Güncel Duyurular
                </button>
              </li>
            </ul>
          </div>

          {/* İletişim & Ziyaret */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              İletişim & Ziyaret
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-300 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                <a href={`tel:${CONTACT_INFO.phoneTel}`} className="font-mono hover:text-white">
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {CONTACT_INFO.instagramHandle}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href={CONTACT_INFO.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#780202] hover:bg-[#5a0101] text-white text-xs font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp İletişim</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} {CONTACT_INFO.foundationName}. Tüm hakları mahfuzdur.
          </div>
          <div className="flex items-center gap-2 italic text-neutral-400">
            <span>“El-mer'u me'a men ehabbe” · Sevilen ile beraber olunur.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
