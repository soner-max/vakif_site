import React, { useState } from 'react';
import { Calendar, Users, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { READING_CAMP_PROGRAMS, CAMP_ACTIVITIES, CampProgram, hasValidYear } from '../utils/camps';

interface CampCardProps {
  program: CampProgram;
}

const CampCard: React.FC<CampCardProps> = ({ program }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = program.images && program.images.length > 0 ? program.images : [];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white dark:bg-[#1c1c1e] rounded-3xl p-5 sm:p-6 border border-[#e7e5e4] dark:border-neutral-800 shadow-xs flex flex-col justify-between hover:border-[#780202] dark:hover:border-neutral-600 hover:shadow-md transition-all">
      <div>
        {images.length > 0 && (
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl bg-[#fafaf9] dark:bg-neutral-800 mb-5 select-none group">
            <img
              src={images[currentIdx]}
              alt={`${program.title} fotoğrafı ${currentIdx + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              loading="lazy"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Önceki Görsel"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors shadow-sm focus:outline-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Sonraki Görsel"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors shadow-sm focus:outline-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[11px] font-medium text-white shadow-xs">
                  {currentIdx + 1} / {images.length}
                </div>

                <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 pointer-events-none">
                  {images.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      aria-label={`Görsel ${dotIdx + 1}'e git`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIdx(dotIdx);
                      }}
                      className={`pointer-events-auto h-1.5 rounded-full transition-all ${
                        dotIdx === currentIdx
                          ? 'w-4 bg-white shadow-xs'
                          : 'w-1.5 bg-white/60 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#780202] dark:text-neutral-400">
            7 Gün Yatılı
          </span>
        </div>

        <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-3 leading-snug">
          {program.title}
        </h3>

        <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400 mb-4 pb-4 border-b border-[#e7e5e4] dark:border-neutral-800">
          {hasValidYear(program.year) && (
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#780202] dark:text-neutral-400 shrink-0" />
              <span className="font-medium text-neutral-700 dark:text-neutral-300">{program.year}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span>Üniversite Öğrencileri</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-200">
            Aktiviteler
          </h4>
          <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
            {CAMP_ACTIVITIES.map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#780202] dark:text-neutral-300 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const ReadingCamps: React.FC = () => {
  return (
    <section id="reading-camps" className="py-12 lg:py-16 bg-[#fafaf9] dark:bg-[#121212] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Manevi İnziva & Tefekkür Kampları
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Okuma Kampları & İlim Programları
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Zihninizi günlük koşturmacadan arındırıp imani hakikatleri derinlemesine okumak ve
            mütalaa etmek için tertip edilen yatılı üniversite okuma kamplarımız.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {READING_CAMP_PROGRAMS.map((prog, index) => (
            <CampCard key={`${prog.title}-${index}`} program={prog} />
          ))}
        </div>
      </div>
    </section>
  );
};
