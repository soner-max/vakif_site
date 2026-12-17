import React, { useState, useMemo } from 'react';
import { BookOpen, Search, Clock, RefreshCw, UserCheck } from 'lucide-react';
import { HATIM_PARTICIPANTS, getActiveHatimWeekData, calculateCurrentJuz, filterHatimParticipants } from '../data/hatimData';
import { CONTACT_INFO } from '../data/mockData';

export const HatimProgram: React.FC = () => {
  const autoWeekData = useMemo(() => getActiveHatimWeekData(), []);
  
  // State for manual week override (testing) or automated
  const [isManualMode, setIsManualMode] = useState<boolean>(false);
  const [manualWeek, setManualWeek] = useState<number>(autoWeekData.weekNumber);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeWeek = isManualMode ? manualWeek : autoWeekData.weekNumber;

  // Filter participants based on search query (name or juz number) with Turkish locale support
  const filteredParticipants = useMemo(() => {
    return filterHatimParticipants(HATIM_PARTICIPANTS, activeWeek, searchQuery);
  }, [activeWeek, searchQuery]);

  return (
    <div className="py-12 lg:py-16 bg-[#fafaf9] dark:bg-[#121212] min-h-[80vh] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#780202]/10 dark:bg-neutral-800 text-[#780202] dark:text-neutral-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>İlim & Medya Programları</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Hatim Programı
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            {CONTACT_INFO.foundationName} bünyesinde sürdürülen 30 kişilik haftalık cüz rotasyonlu hatim takibi.
          </p>
        </div>

        {/* Active Week Status Banner */}
        <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl p-6 sm:p-8 border border-[#e7e5e4] dark:border-neutral-800 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#780202] animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#780202] dark:text-neutral-400">
                  Aktif Dönem Durumu
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-3">
                <span>{activeWeek}. Hafta</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#780202]/10 text-[#780202] dark:bg-neutral-800 dark:text-neutral-300">
                  30 Cüz Döngüsü
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 pt-1">
                <Clock className="w-3.5 h-3.5 text-[#780202]" />
                <span>Her Perşembe 23:59'da güncellenir</span>
                <span className="text-neutral-300 dark:text-neutral-700">|</span>
                <span>Türkiye Saati (UTC+3)</span>
              </p>
            </div>

            {/* Week Selector / Testing Toggle */}
            <div className="w-full md:w-auto bg-[#fafaf9] dark:bg-neutral-800/60 p-4 rounded-xl border border-[#e7e5e4] dark:border-neutral-700/60 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  Hafta Görünümü / Test
                </span>
                <button
                  onClick={() => {
                    setIsManualMode(!isManualMode);
                    setManualWeek(autoWeekData.weekNumber);
                  }}
                  className="text-[11px] font-medium text-[#780202] dark:text-neutral-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  {isManualMode ? 'Otomatik Moda Dön' : 'Hafta Değiştir'}
                </button>
              </div>

              {isManualMode ? (
                <div className="flex items-center gap-2">
                  <select
                    value={manualWeek}
                    onChange={(e) => setManualWeek(Number(e.target.value))}
                    aria-label="Hafta seçin"
                    className="w-full px-3 py-1.5 text-xs bg-white dark:bg-neutral-900 border border-[#e7e5e4] dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-[#780202]"
                  >
                    {Array.from({ length: 52 }, (_, i) => i + 1).map((w) => (
                      <option key={w} value={w}>
                        {w}. Hafta
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                  Otomatik mod aktif (Gerçek zamanlı hesaplanıyor).
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search & List Card */}
        <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-[#e7e5e4] dark:border-neutral-800 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#e7e5e4] dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <div className="w-8 h-8 rounded-lg bg-[#780202]/10 text-[#780202] dark:text-neutral-300 flex items-center justify-center shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Katılımcı Cüz Dağılımı ({filteredParticipants.length} Kişi)
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Bu hafta okunacak cüzlerin listesi
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="İsim veya cüz ara..."
                aria-label="İsim veya cüz ara"
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#fafaf9] dark:bg-neutral-900 border border-[#e7e5e4] dark:border-neutral-700 rounded-xl text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:border-[#780202] transition-colors"
              />
            </div>
          </div>

          {/* Table / List View (3 Columns Only, Compact Padding, No Overflow) */}
          {filteredParticipants.length === 0 ? (
            <div className="p-12 text-center text-neutral-500 dark:text-neutral-400 text-sm">
              Aranan kriterlere uygun katılımcı bulunamadı.
            </div>
          ) : (
            <div className="w-full overflow-x-hidden">
              <table className="w-full text-left border-collapse table-fixed">
                <thead>
                  <tr className="bg-[#fafaf9] dark:bg-neutral-900/60 border-b border-[#e7e5e4] dark:border-neutral-800 text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    <th className="py-3 px-3 sm:px-4 w-[45%]">Katılımcı Adı</th>
                    <th className="py-3 px-3 sm:px-4 w-[28%]">Başlangıç Cüzü</th>
                    <th className="py-3 px-3 sm:px-4 w-[27%] text-right">Bu Haftaki Cüz</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e7e5e4] dark:divide-neutral-800 text-xs sm:text-sm">
                  {filteredParticipants.map((participant) => {
                    const currentJuz = calculateCurrentJuz(participant.startJuz, activeWeek);
                    return (
                      <tr
                        key={participant.id}
                        className="hover:bg-[#fafaf9]/80 dark:hover:bg-neutral-800/50 transition-colors"
                      >
                        <td className="py-2.5 px-3 sm:px-4 font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                          {participant.name}
                        </td>
                        <td className="py-2.5 px-3 sm:px-4 text-neutral-600 dark:text-neutral-400 font-medium truncate">
                          {participant.startJuz}. Cüz
                        </td>
                        <td className="py-2.5 px-3 sm:px-4 text-right">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#780202]/10 dark:bg-neutral-800 text-[#780202] dark:text-neutral-200 font-bold text-xs shadow-2xs border border-[#780202]/20 dark:border-neutral-700 whitespace-nowrap">
                            {currentJuz}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer Note */}
          <div className="p-4 sm:p-5 bg-[#fafaf9] dark:bg-neutral-900/40 border-t border-[#e7e5e4] dark:border-neutral-800 text-center">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Not: Katılımcı isimlerini değiştirmek veya özelleştirmek için <code className="px-1.5 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 font-mono text-[11px]">src/data/hatimData.ts</code> dosyasını güncelleyebilirsiniz.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
