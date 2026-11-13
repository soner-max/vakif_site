import React, { useState } from 'react';
import { Bell, Calendar, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/mockData';
import { Announcement } from '../types';

export const AnnouncementsView: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(ANNOUNCEMENTS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="announcements" className="py-12 lg:py-16 bg-white dark:bg-[#121212] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Medrese Haberleri & Bilgilendirme
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Güncel Duyurular
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Ders saatleri değişiklikleri, özel mütalaa programları ve vakıf faaliyet duyuruları.
          </p>
        </div>

        <div className="space-y-4">
          {ANNOUNCEMENTS.map((ann) => {
            const isExpanded = expandedId === ann.id;
            return (
              <div
                key={ann.id}
                className="bg-[#fafaf9] dark:bg-[#1c1c1e] rounded-2xl border border-[#e7e5e4] dark:border-neutral-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleExpand(ann.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      {ann.isUrgent && (
                        <span className="flex items-center gap-1 font-bold text-[#780202] dark:text-neutral-300">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Önemli Duyuru
                        </span>
                      )}
                      <span className="text-neutral-500 dark:text-neutral-400">{ann.date}</span>
                      <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-600">·</span>
                      <span className="font-semibold text-[#780202] dark:text-neutral-300">
                        {ann.category}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {ann.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                      {ann.summary}
                    </p>
                  </div>

                  <div className="p-2 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shrink-0 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-[#e7e5e4] dark:border-neutral-800 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed bg-white/60 dark:bg-neutral-850/50">
                    <p>{ann.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
