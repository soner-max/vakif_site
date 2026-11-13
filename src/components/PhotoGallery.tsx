import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { FACILITIES, CONTACT_INFO } from '../data/mockData';

export const PhotoGallery: React.FC = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto = activePhotoIndex !== null ? FACILITIES[activePhotoIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + FACILITIES.length) % FACILITIES.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % FACILITIES.length);
    }
  };

  return (
    <section id="gallery" className="py-12 lg:py-16 bg-white dark:bg-[#121212] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#780202] dark:text-neutral-400 mb-2">
            Hizmet Noktalarımız & Külliyelerimiz
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
            Medresemiz ve Tesislerimiz
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            {CONTACT_INFO.foundationName} çatısı altında faaliyet gösteren 4 yerleşkemiz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACILITIES.map((facility, idx) => (
            <div
              key={facility.id}
              onClick={() => setActivePhotoIndex(idx)}
              className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-neutral-900 cursor-pointer shadow-xs border border-[#e7e5e4] dark:border-neutral-800 hover:shadow-xl transition-all flex flex-col justify-end"
            >
              <img
                src={facility.imageUrl}
                alt={facility.name}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-300">
                  {facility.status}
                </span>
                <h4 className="text-sm font-bold mt-0.5 line-clamp-1">
                  {facility.name}
                </h4>
                <p className="text-[11px] text-neutral-300 flex items-center gap-1 mt-1 line-clamp-1">
                  <MapPin className="w-3 h-3 text-[#780202] shrink-0" />
                  <span>{facility.location}</span>
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-white group-hover:underline transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Detayları İncele</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-modal-title"
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#1c1c1e] rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 text-white"
            >
              <button
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                onClick={handlePrev}
                aria-label="Önceki Tesis"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Sonraki Tesis"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="aspect-16/10 w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 bg-[#121212] border-t border-neutral-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                      {activePhoto.status}
                    </span>
                    <h3 id="facility-modal-title" className="text-lg font-bold mt-0.5">
                      {activePhoto.name}
                    </h3>
                  </div>
                  <span className="text-xs text-neutral-400">
                    {activePhotoIndex! + 1} / {FACILITIES.length}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-neutral-300 mt-2 font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-[#780202]" />
                  <span>{activePhoto.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 mt-3 leading-relaxed">
                  {activePhoto.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
