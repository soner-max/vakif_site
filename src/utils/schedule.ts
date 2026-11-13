import { Lesson, ContactFormData, FormValidationResult, DayName } from '../types';

export const TURKISH_DAYS_MAP: Record<number, DayName> = {
  0: 'Pazar',
  1: 'Pazartesi',
  2: 'Salı',
  3: 'Çarşamba',
  4: 'Perşembe',
  5: 'Cuma',
  6: 'Cumartesi'
};

/**
 * Automatically retrieves the lesson corresponding to the provided or system date.
 * e.g., on Thursday (Perşembe), returns the Perşembe lesson ("Umumi Ders").
 */
export function getTodayLesson(lessons: Lesson[], date: Date = new Date()): Lesson {
  if (lessons.length === 0) {
    throw new Error('Ders listesi boş');
  }

  const currentDayName = TURKISH_DAYS_MAP[date.getDay()];
  const todayLesson = lessons.find((l) => l.day === currentDayName);

  return todayLesson || lessons[0];
}

/**
 * Retrieves the featured/upcoming lesson, defaulting to today's scheduled lesson.
 */
export function getNextFeaturedLesson(
  lessons: Lesson[],
  currentDayIndex?: number,
  _currentTimeStr?: string
): Lesson {
  if (typeof currentDayIndex === 'number') {
    const dayIndexMap: Record<number, DayName> = {
      1: 'Pazartesi',
      2: 'Salı',
      3: 'Çarşamba',
      4: 'Perşembe',
      5: 'Cuma',
      6: 'Cumartesi',
      7: 'Pazar'
    };
    const targetDay = dayIndexMap[currentDayIndex];
    const found = lessons.find((l) => l.day === targetDay);
    if (found) return found;
  }

  return getTodayLesson(lessons);
}

export function validateContactForm(data: ContactFormData): FormValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Lütfen adınızı ve soyadınızı belirtiniz.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi giriniz.';
  }

  const cleanPhone = data.phone.replace(/[\s()-]/g, '');
  if (!data.phone || cleanPhone.length < 10) {
    errors.phone = 'Geçerli bir telefon numarası giriniz (en az 10 hane).';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Mesajınız en az 10 karakter olmalıdır.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
