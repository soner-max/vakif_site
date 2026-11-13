import React from 'react';
import { BookOpen, MapPin } from 'lucide-react';
import { FACILITIES, CONTACT_INFO } from '../data/mockData';

const WHY_READ_TOGETHER_ITEMS = [
  'Çünkü Risale-i Nur’u birlikte okumanın feyzi bir başkadır.',
  'Anlayamadığımız hakikatler olabilir. Bunları daha iyi bilenlere sormalıyız.',
  'Birbirimizden güzel etkilenip destek olmaya ihtiyaç vardır.',
  'Birlikten kuvvet doğar. Ehl-i küfür bir aradayken biz de bir arada olup imana çalışmalıyız.',
  'Bu günah dolu asırda nezih ve iman konuşulan bir ortamda sosyalleşmemiz gerekir.',
  'Kur’an’ı yaşamakta tek başımıza olmadığımızı görmeye ihtiyaç vardır.',
];

interface CorporateProps {
  subSection?: 'about' | 'facilities';
}

export const Corporate: React.FC<CorporateProps> = ({ subSection = 'about' }) => {
  return (
    <section id="corporate" className="py-12 lg:py-16 bg-white dark:bg-[#121212] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {(subSection === 'about' || !subSection) && (
          <div id="about" className="mb-20">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
                Kurumsal Kimlik & İlim Mirası
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                {CONTACT_INFO.foundationName}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {CONTACT_INFO.foundationName}; Bediüzzaman Said Nursî Hazretlerinin telif ettiği
                Kur’an tefsiri Risale-i Nur Külliyatı ekseninde, asrımızın akıl ve kalp buhranlarına Kur’ani
                hakikatlerle cevaplar sunmak amacıyla Bandırma'da faaliyet gösteren ilmî, ahlakî ve hayrî bir cemiyettir.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Vakfımız bünyesindeki medrese ve ilim halkalarında; tahkikî imanın inkişafına vesile olmak,
                gençlerimizi manevi değerlerle donatmak, toplumda uhuvvet ve muhabbet bağlarını pekiştirmek
                gayesiyle haftalık dersler, okuma atölyeleri ve tefekkür programları tertip edilmektedir.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-[#fafaf9] dark:bg-[#1c1c1e] border border-[#e7e5e4] dark:border-neutral-800 p-6 sm:p-8 shadow-xs">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-5 flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#780202] dark:text-neutral-300 shrink-0" />
                <span>Neden Birlikte Okumalıyız?</span>
              </h3>
              <ul className="space-y-3.5">
                {WHY_READ_TOGETHER_ITEMS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-[#780202] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div id="facilities" className={subSection === 'facilities' ? '' : 'pt-10 border-t border-[#e7e5e4] dark:border-neutral-800'}>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
              Hizmet Alanlarımız
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100">
              Medresemiz ve Tesislerimiz
            </h3>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
              {CONTACT_INFO.foundationName} bünyesinde hizmet veren merkezimiz ve medrese şubelerimiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACILITIES.map((facility, index) => (
              <div
                key={facility.id}
                className="bg-[#fafaf9] dark:bg-[#1c1c1e] rounded-2xl p-6 border border-[#e7e5e4] dark:border-neutral-800 flex flex-col justify-between hover:border-[#780202] dark:hover:border-neutral-600 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold font-mono text-[#780202] dark:text-neutral-300">
                      0{index + 1}
                    </span>
                    {facility.status && (
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#780202]/10 text-[#780202] dark:text-neutral-200">
                        {facility.status}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                    {facility.name}
                  </h4>

                  <div className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 mb-3">
                    <MapPin className="w-4 h-4 text-[#780202] dark:text-neutral-400 shrink-0 mt-0.5" />
                    <span className="font-medium text-neutral-800 dark:text-neutral-200">
                      {facility.location}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
