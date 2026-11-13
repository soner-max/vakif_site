import React from 'react';
import { Info, MessageCircle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Lesson } from '../types';
import { WEEKLY_LESSONS, CONTACT_INFO } from '../data/mockData';
import { LessonCard } from './LessonCard';
import { TURKISH_DAYS_MAP } from '../utils/schedule';
import { NavigationTarget } from './Navbar';

interface WeeklyScheduleProps {
  onNavigate?: (target: NavigationTarget) => void;
}

export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({ onNavigate }) => {
  const currentDayName = TURKISH_DAYS_MAP[new Date().getDay()];

  const handleContactClick = () => {
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="weekly-schedule" className="py-12 lg:py-16 bg-white dark:bg-[#121212] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Haftalık İlim ve Sohbet Programı
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Haftalık Ders Takvimi
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            {CONTACT_INFO.foundationName} bünyesinde haftanın her günü gerçekleşen Risale-i Nur mütalaa ve tefekkür dersleri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEEKLY_LESSONS.map((lesson) => (
            <LessonCard
              key={lesson.day}
              lesson={lesson}
              isToday={lesson.day === currentDayName}
            />
          ))}
        </div>

        <div className="mt-12 space-y-6">
          {/* Ders Notları */}
          <div className="bg-[#fafaf9] dark:bg-[#1c1c1e] rounded-2xl p-6 sm:p-7 border border-[#e7e5e4] dark:border-neutral-800 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#780202]/10 text-[#780202] dark:text-neutral-200 flex items-center justify-center shrink-0">
                <Info className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Ders Notları
              </h3>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#780202] mt-2 shrink-0" />
                <span>Dersler genel olarak 20:00'da yapılmaktadır. Ancak saatler değişebilir. Detaylı bilgi için iletişime geçin.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#780202] mt-2 shrink-0" />
                <span>Tüm derslerimizde ikramlarımız olmaktadır.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#780202] mt-2 shrink-0" />
                <span>Pazar günü ihlas dersi akşam saatlerinde, ortaokullu dersi ise 10:30-13:30 arası gerçekleşmektedir.</span>
              </li>
            </ul>
          </div>

          {/* Bayan Dersleri Banner */}
          <div className="bg-[#780202] rounded-2xl p-6 sm:p-7 border border-[#5a0101] shadow-md text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 text-white border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80 block mb-1">
                    Hanımefendilere Özel
                  </span>
                  <p className="text-xs sm:text-sm font-bold tracking-wide text-white leading-relaxed">
                    BAYANLARA YÖNELİK HAFTALIK DERS TAKVİMİ, SAAT VE KONUM BİLGİSİ İÇİN BİZİMLE İLETİŞİME GEÇİN.
                  </p>
                </div>
              </div>

              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-[#780202] bg-white hover:bg-stone-100 transition-all flex items-center justify-center gap-2 shadow-xs shrink-0 active:scale-[0.98] cursor-pointer"
              >
                <span>İletişime Geçin</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#780202]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
