export interface CampProgram {
  title: string;
  year?: string;
  images: string[];
}

export const CAMP_ACTIVITIES: string[] = [
  "Kur'an Okuma",
  "Risale-i Nur Okuma",
  "Teheccüd",
  "Mütalaalar",
  "Gezi - Kültür Programı"
];

export const READING_CAMP_PROGRAMS: CampProgram[] = [
  {
    title: "Antalya, Korkuteli Programı",
    year: "2023-2024",
    images: ["/images/activities/17.jpg", "/images/activities/18.jpg"]
  },
  {
    title: "Manisa, Akhisar Programı",
    year: "2026-2027",
    images: ["/images/activities/15.jpg", "/images/activities/16.jpg"]
  },
  {
    title: "Kocaeli, Dilovası Programı",
    year: "2024-2025",
    images: ["/images/activities/6.jpg", "/images/activities/7.jpg", "/images/activities/8.jpg", "/images/activities/9.jpg"]
  },
  {
    title: "Bursa, Yenişehir Programı",
    year: "2025-2026",
    images: ["/images/activities/1.jpg", "/images/activities/14.jpg", "/images/activities/22.jpg"]
  },
  {
    title: "Isparta, Barla Programı",
    year: "2023-2024",
    images: ["/images/activities/19.jpg", "/images/activities/20.jpg"]
  },
  {
    title: "Eskişehir, Odunpazarı Programı",
    year: "2023-2024",
    images: ["/images/activities/3.jpg", "/images/activities/4.jpg", "/images/activities/5.jpg", "/images/activities/21.jpg"]
  },
  {
    title: "Balıkesir, Merkez Programı",
    year: "2024-2025",
    images: ["/images/activities/13.jpg", "/images/activities/26.jpg"]
  },
  {
    title: "İstanbul Programı",
    year: "2024-2025",
    images: ["/images/activities/11.jpg", "/images/activities/12.jpg", "/images/activities/23.jpg", "/images/activities/24.jpg"]
  },
  {
    title: "Ankara, Yenimahalle Programı",
    year: "2025-2026",
    images: ["/images/activities/27.jpg"]
  }
];

export function hasValidYear(year?: string): boolean {
  return typeof year === 'string' && year.trim().length > 0;
}

export function formatCampDuration(): string {
  return "7 Gün Yatılı";
}

export function formatTargetAudience(): string {
  return "Üniversite Öğrencileri";
}
