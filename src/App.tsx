import React, { useState, useEffect } from 'react';
import { Navbar, NavigationTarget } from './components/Navbar';
import { AlertBanner } from './components/AlertBanner';
import { HeroDailyQuote } from './components/HeroDailyQuote';
import { WeeklySchedule } from './components/WeeklySchedule';
import { VisualQuotes } from './components/VisualQuotes';
import { PhotoGallery } from './components/PhotoGallery';
import { ReadingCamps } from './components/ReadingCamps';
import { Corporate } from './components/Corporate';
import { ContactSection } from './components/ContactSection';
import { AnnouncementsView } from './components/AnnouncementsView';
import { HatimProgram } from './components/HatimProgram';
import { QuoteDownloadModal } from './components/QuoteDownloadModal';
import { Footer } from './components/Footer';
import { WEEKLY_LESSONS } from './data/mockData';
import { getNextFeaturedLesson } from './utils/schedule';
import { Quote, Lesson } from './types';

export default function App() {
  const [currentTarget, setCurrentTarget] = useState<NavigationTarget>('home');
  const [selectedQuoteForModal, setSelectedQuoteForModal] = useState<Quote | null>(null);

  // Dark mode initialized from system preference or localStorage
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme_preference');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme_preference', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme_preference', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleNavigate = (target: NavigationTarget) => {
    setCurrentTarget(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compute next featured lesson for banner and hero
  const todayIndex = new Date().getDay() === 0 ? 7 : new Date().getDay();
  const currentHours = String(new Date().getHours()).padStart(2, '0') + ':' + String(new Date().getMinutes()).padStart(2, '0');
  const featuredLesson: Lesson = getNextFeaturedLesson(WEEKLY_LESSONS, todayIndex, currentHours);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Navigation Header */}
      <Navbar
        currentTarget={currentTarget}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      <AlertBanner
        onNavigate={handleNavigate}
        lessons={WEEKLY_LESSONS}
      />

      {/* 3. Main Body Views */}
      <main className="flex-1">
        {currentTarget === 'home' && (
          <HeroDailyQuote
            onNavigate={handleNavigate}
            onOpenQuoteModal={(quote) => setSelectedQuoteForModal(quote)}
            featuredLesson={featuredLesson}
          />
        )}

        {currentTarget === 'lessons-schedule' && (
          <WeeklySchedule onNavigate={handleNavigate} />
        )}

        {currentTarget === 'lessons-camps' && (
          <ReadingCamps />
        )}

        {currentTarget === 'media-hatim' && (
          <HatimProgram />
        )}

        {currentTarget === 'media-announcements' && (
          <AnnouncementsView />
        )}

        {currentTarget === 'media-gallery' && (
          <PhotoGallery />
        )}

        {currentTarget === 'media-quotes' && (
          <VisualQuotes onOpenQuoteModal={(quote) => setSelectedQuoteForModal(quote)} />
        )}

        {currentTarget === 'corporate-about' && (
          <Corporate subSection="about" />
        )}

        {currentTarget === 'corporate-facilities' && (
          <Corporate subSection="facilities" />
        )}

        {currentTarget === 'contact' && (
          <ContactSection />
        )}
      </main>

      {/* 4. Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 5. Quote Download / Share Canvas Modal */}
      <QuoteDownloadModal
        quote={selectedQuoteForModal}
        onClose={() => setSelectedQuoteForModal(null)}
      />
    </div>
  );
}
