import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Download,
  Sparkles,
  Calendar,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Building,
  Quote as QuoteIcon,
  Camera
} from 'lucide-react';
import { Quote, Lesson } from '../types';
import { HERO_IMAGE, DAILY_QUOTES, CONTACT_INFO, VAKIF_CAROUSEL_IMAGES } from '../data/mockData';
import { NavigationTarget } from './Navbar';

interface HeroDailyQuoteProps {
  onNavigate: (target: NavigationTarget) => void;
  onOpenQuoteModal: (quote: Quote) => void;
  featuredLesson: Lesson;
}

export const HeroDailyQuote: React.FC<HeroDailyQuoteProps> = ({
  onNavigate,
  onOpenQuoteModal,
}) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const quote = DAILY_QUOTES[currentQuoteIndex];

  const handleNextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % DAILY_QUOTES.length);
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalSlides = VAKIF_CAROUSEL_IMAGES.length;

  const handlePrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, handleNextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 50) {
        handleNextSlide();
      } else if (distance < -50) {
        handlePrevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="relative overflow-hidden bg-[#fafaf9] dark:bg-[#121212] pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-[#e7e5e4] dark:border-neutral-800 transition-colors">
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
        <img
          src={HERO_IMAGE}
          alt="Medrese Avlusu Arka Planı"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover filter blur-xs"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            <span>{CONTACT_INFO.foundationName}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            Akıl ve Kalbin İttihadıyla <br className="hidden sm:inline" />
            <span className="text-[#780202] dark:text-white">Hakikat İlmine</span> Yolculuk
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            Kur’an-ı Kerim tefsiri Risale-i Nur Külliyatı ekseninde haftalık ders halkaları,
            manevi sohbetler ve tefekkür iklimi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Column: Daily Quote Card */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="h-full bg-white dark:bg-[#1c1c1e] text-neutral-900 dark:text-neutral-100 rounded-2xl p-6 sm:p-7 shadow-sm border border-[#e7e5e4] dark:border-neutral-800 relative flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#780202]/5 rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-3 pb-2 border-b border-[#e7e5e4] dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#780202]" />
                    <span className="font-semibold text-[#780202] dark:text-neutral-200">Günün Vecizesi</span>
                  </div>
                  <button
                    onClick={handleNextQuote}
                    className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-[#780202] dark:hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
                  >
                    Farklı Vecize Göster
                  </button>
                </div>

                <div className="my-3">
                  <QuoteIcon className="w-6 h-6 text-[#780202]/40 mb-2" />
                  <blockquote className="text-base sm:text-lg lg:text-xl leading-relaxed text-neutral-900 dark:text-neutral-100 font-medium">
                    “{quote.text}”
                  </blockquote>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e7e5e4] dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#780202] dark:text-neutral-200">
                    {quote.source}
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Konu: {quote.topic} Risalesi
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenQuoteModal(quote)}
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#780202] hover:bg-[#5a0101] rounded-lg shadow-xs transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Görseli İndir / Paylaş</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Medrese Sanctuary Card - Carousel */}
          <div className="lg:col-span-6 flex flex-col">
            <div
              className="h-full relative rounded-3xl overflow-hidden shadow-sm border border-[#e7e5e4] dark:border-neutral-800 group min-h-[280px] select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {VAKIF_CAROUSEL_IMAGES.map((img, index) => (
                <div
                  key={img.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                  aria-hidden={index !== currentSlide}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
              ))}

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/20 z-20 pointer-events-none" />

              <div className="absolute top-4 right-4 z-40 flex items-center justify-end pointer-events-auto">
                <span className="font-mono text-[11px] font-medium bg-black/60 text-stone-200 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/15">
                  {currentSlide + 1} / {totalSlides}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevSlide();
                }}
                aria-label="Önceki Fotoğraf"
                className="absolute left-3 top-[42%] -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-black/50 hover:bg-black/85 text-white backdrop-blur-xs flex items-center justify-center border border-white/25 transition-all opacity-80 hover:opacity-100 sm:opacity-75 sm:group-hover:opacity-100 focus:opacity-100 active:scale-95 cursor-pointer shadow-md pointer-events-auto"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextSlide();
                }}
                aria-label="Sonraki Fotoğraf"
                className="absolute right-3 top-[42%] -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-black/50 hover:bg-black/85 text-white backdrop-blur-xs flex items-center justify-center border border-white/25 transition-all opacity-80 hover:opacity-100 sm:opacity-75 sm:group-hover:opacity-100 focus:opacity-100 active:scale-95 cursor-pointer shadow-md pointer-events-auto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end p-4 sm:p-5 text-white pointer-events-none font-sans">
                <h3 className="text-lg sm:text-xl font-bold leading-snug font-sans">
                  {VAKIF_CAROUSEL_IMAGES[currentSlide].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 line-clamp-2 leading-relaxed font-sans">
                  {VAKIF_CAROUSEL_IMAGES[currentSlide].description}
                </p>

                <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('corporate-facilities')}
                    className="text-xs font-semibold text-white hover:underline flex items-center gap-1 transition-colors cursor-pointer pointer-events-auto font-sans"
                  >
                    <span>Medresemizi İnceleyin</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5 pointer-events-auto" role="tablist" aria-label="Fotoğraf Seçici">
                    {VAKIF_CAROUSEL_IMAGES.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentSlide(dotIdx);
                        }}
                        aria-label={`Fotoğraf ${dotIdx + 1}'e git`}
                        aria-selected={dotIdx === currentSlide}
                        role="tab"
                        className={`transition-all duration-300 cursor-pointer ${
                          dotIdx === currentSlide
                            ? 'w-6 h-1.5 bg-white rounded-full shadow-xs'
                            : 'w-1.5 h-1.5 bg-white/45 hover:bg-white/80 rounded-full'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate('lessons-schedule')}
            className="text-left bg-white dark:bg-[#1c1c1e] rounded-2xl p-6 shadow-xs border border-[#e7e5e4] dark:border-neutral-800 hover:border-[#780202] dark:hover:border-neutral-600 transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#780202]/10 text-[#780202] dark:text-neutral-200 flex items-center justify-center mb-4 group-hover:bg-[#780202] group-hover:text-white transition-colors">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Haftalık Ders Takvimi
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
              Umumî meclisler, gençlik sohbetleri, hanımlar dersleri ve ihtisas okuma günleri.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#780202] dark:text-neutral-300">
              <span>Programı Gör</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('corporate-facilities')}
            className="text-left bg-white dark:bg-[#1c1c1e] rounded-2xl p-6 shadow-xs border border-[#e7e5e4] dark:border-neutral-800 hover:border-[#780202] dark:hover:border-neutral-600 transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#780202]/10 text-[#780202] dark:text-neutral-200 flex items-center justify-center mb-4 group-hover:bg-[#780202] group-hover:text-white transition-colors">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Medresemiz ve Tesislerimiz
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
              Ana Vakıf, İhlas Medresesi, Uhuvvet Medresesi ve yapımı süren Nursite yerleşkemiz.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#780202] dark:text-neutral-300">
              <span>Tesisleri İncele</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="text-left bg-white dark:bg-[#1c1c1e] rounded-2xl p-6 shadow-xs border border-[#e7e5e4] dark:border-neutral-800 hover:border-[#780202] dark:hover:border-neutral-600 transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#780202]/10 text-[#780202] dark:text-neutral-200 flex items-center justify-center mb-4 group-hover:bg-[#780202] group-hover:text-white transition-colors">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Konum & Yol Tarifi
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
              Bandırma Çınarlı Mahallesindeki vakıf merkezimiz ve Google Haritalar yol tarifi.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#780202] dark:text-neutral-300">
              <span>Ulaşım Bilgileri</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
