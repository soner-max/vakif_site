import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { Lesson } from '../types';
import { TURKISH_DAYS_MAP, getTodayLesson } from '../utils/schedule';
import { NavigationTarget } from './Navbar';

interface AlertBannerProps {
  onNavigate: (target: NavigationTarget) => void;
  lessons: Lesson[];
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ onNavigate, lessons }) => {
  const today = new Date();
  const dayName = TURKISH_DAYS_MAP[today.getDay()] || 'Cuma';
  const timeStr = '20:00';
  const todayLesson = getTodayLesson(lessons, today);
  const lessonTitle = todayLesson ? todayLesson.title : 'Umumi Ders & Mütalaa';

  return (
    <div className="bg-[#780202] text-white border-b border-[#5a0101] shadow-sm relative z-30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-center sm:text-left">
          <div className="flex items-center gap-1.5 font-semibold text-white tracking-wide">
            <Calendar className="w-4 h-4 text-white shrink-0" />
            <span>{dayName} · {timeStr}</span>
          </div>

          <span className="hidden sm:inline text-white/40">•</span>

          <div className="flex items-center gap-1.5 font-medium text-white/95">
            <span className="text-white/80">Bugünkü Ders:</span>
            <span className="font-semibold text-white">{lessonTitle}</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('lessons-schedule')}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-[#780202] hover:bg-stone-100 shadow-xs transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Haftalık Program</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#780202]" />
        </button>
      </div>
    </div>
  );
};
