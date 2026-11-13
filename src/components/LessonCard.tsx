import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  isToday?: boolean;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, isToday = false }) => {
  return (
    <div
      className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
        isToday
          ? 'bg-[#780202]/5 dark:bg-[#780202]/20 border-[#780202] shadow-sm ring-1 ring-[#780202]/30'
          : 'bg-white dark:bg-[#1c1c1e] border-[#e7e5e4] dark:border-neutral-800 shadow-2xs hover:border-[#780202] dark:hover:border-neutral-600'
      }`}
    >
      <div>
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#e7e5e4] dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base tracking-wider uppercase text-neutral-900 dark:text-neutral-100">
              {lesson.day}
            </span>
            {isToday && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#780202] text-white">
                Bugün
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#780202] dark:text-neutral-300 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#780202] dark:text-neutral-300 shrink-0" />
            <span>{lesson.time}</span>
          </div>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100 leading-snug">
          {lesson.title}
        </h3>

        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
          {lesson.subtitle}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#e7e5e4] dark:border-neutral-800 flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
        <MapPin className="w-4 h-4 text-[#780202] dark:text-neutral-400 shrink-0" />
        <span className="font-semibold text-neutral-900 dark:text-neutral-200">
          {lesson.location}
        </span>
      </div>
    </div>
  );
};
