export type DayName = 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar';

export interface Lesson {
  day: DayName;
  time: string;
  title: string;
  subtitle: string;
  location: string;
}

export interface Quote {
  id: string;
  text: string;
  source: string;
  topic: 'İman' | 'Tevhid' | 'İhlas' | 'Sabır' | 'Şükür' | 'Uhuvvet' | 'Gençlik' | 'İlim';
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: 'Program' | 'Ders' | 'Kamp' | 'Vakıf';
  summary: string;
  content: string;
  isUrgent?: boolean;
}

export interface FacilityLocation {
  id: string;
  name: string;
  location: string;
  status?: string;
  imageUrl: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}
