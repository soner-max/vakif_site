import React, { useState } from 'react';
import { Download, Copy, Check, Sparkles, Quote as QuoteIcon } from 'lucide-react';
import { Quote } from '../types';
import { DAILY_QUOTES, QUOTE_CANVAS_IMAGE } from '../data/mockData';

interface VisualQuotesProps {
  onOpenQuoteModal: (quote: Quote) => void;
}

export const VisualQuotes: React.FC<VisualQuotesProps> = ({ onOpenQuoteModal }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const topics = ['all', 'İman', 'Tevhid', 'İhlas', 'Gençlik', 'Uhuvvet'];

  const filteredQuotes = selectedTopic === 'all'
    ? DAILY_QUOTES
    : DAILY_QUOTES.filter((q) => q.topic === selectedTopic);

  const handleCopy = async (quote: Quote) => {
    try {
      await navigator.clipboard.writeText(`"${quote.text}"\n\n— ${quote.source}\n(Onyedi Eylül Kültür Eğitim Vakfı)`);
      setCopiedId(quote.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="visual-quotes" className="py-12 lg:py-16 bg-[#fafaf9] dark:bg-[#121212] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Hakikat Damlaları & Paylaşılabilir Kartlar
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Görsel Risale-i Nur Vecizeleri
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Sosyal medya hesaplarınızda, durumlarınızda veya sevdiklerinizle paylaşabileceğiniz
            yüksek çözünürlüklü imani vecize kartları.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTopic(t)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                selectedTopic === t
                  ? 'bg-[#780202] text-white shadow-sm'
                  : 'bg-white dark:bg-[#1c1c1e] text-neutral-700 dark:text-neutral-300 border border-[#e7e5e4] dark:border-neutral-800 hover:bg-[#fafaf9] dark:hover:bg-neutral-800'
              }`}
            >
              {t === 'all' ? 'Tüm Konular' : t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuotes.map((quote) => (
            <div
              key={quote.id}
              className="relative bg-white dark:bg-[#1c1c1e] rounded-2xl border border-[#e7e5e4] dark:border-neutral-800 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-[#780202] dark:hover:border-neutral-600 transition-all"
            >
              <div className="h-28 relative overflow-hidden bg-[#780202] flex items-center justify-center p-4">
                <img
                  src={QUOTE_CANVAS_IMAGE}
                  alt="Vecize Arka Plan Deseni"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <QuoteIcon className="relative w-10 h-10 text-white/40" />
                <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest text-white bg-black/40 px-2 py-0.5 rounded">
                  {quote.topic}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <blockquote className="text-base sm:text-lg text-neutral-900 dark:text-neutral-100 leading-relaxed italic font-medium">
                  “{quote.text}”
                </blockquote>

                <div className="mt-5 pt-3 border-t border-[#e7e5e4] dark:border-neutral-800 text-xs font-bold text-[#780202] dark:text-neutral-300">
                  — {quote.source}
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#fafaf9] dark:bg-neutral-850/60 border-t border-[#e7e5e4] dark:border-neutral-800 flex items-center justify-between">
                <button
                  onClick={() => handleCopy(quote)}
                  className="flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                >
                  {copiedId === quote.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#780202]" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Metni Kopyala</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onOpenQuoteModal(quote)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#780202] hover:bg-[#5a0101] rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Kartı İndir</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
