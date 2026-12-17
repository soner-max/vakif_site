export interface HatimParticipant {
  id: number;
  name: string;
  startJuz: number; // 1 through 30
}

/**
 * HATIM PARTICIPANTS DATA (30 Entries)
 */
const PARTICIPANT_NAMES: readonly string[] = [
  'Yaşar Özcan',
  'Hasan Arkan',
  'Nurullah Kızılca',
  'Maksut Kaya',
  'Abdülkerim Allahverdi',
  'Soner Tiryak',
  'Nuri Taşçı',
  'Selvet Yıldız',
  'Seyfi Boylu',
  'Mehmet Uysal',
  'Erhan Yılmaz',
  'Abdullah Atay',
  'Harun Kaymazalp',
  'Ali Palaz',
  'Tuncay Keskinler',
  'Ahmet Hoca',
  'Ali Gönen',
  'Muhammed Fasl',
  'Mustafa Saydan',
  'Enes Aydınlı',
  'Mustafa Şen',
  'Mahmut Demir',
  'Hakkı Edincik',
  'Mehmet Öğüt',
  'Yunus Dörma',
  'Günay Tufan',
  'Enes Çözel',
  'Murat Bürçek',
  'Yıldırım As',
  'Yusuf Mencik',
];

export const HATIM_PARTICIPANTS: HatimParticipant[] = PARTICIPANT_NAMES.map((name, index) => {
  const id = index + 1;
  return {
    id,
    name,
    startJuz: id
  };
});

/**
 * Calculates the active Hatim week based on Turkey Time (Europe/Istanbul, UTC+3).
 * Program officially begins Thursday, December 31, 2026 at 23:59.
 * Advances weekly every Thursday at 23:59.
 * Freezes at Week 52 (ending Thursday, December 30, 2027 at 23:59).
 */
export function getActiveHatimWeekData(): { weekNumber: number; startDateStr: string; endDateStr: string } {
  const now = new Date();
  // Turkey time offset is +3 hours (10800000 ms)
  const utcMs = now.getTime() + (now.getTimezoneOffset() * 60 * 1000);
  const turkeyTime = new Date(utcMs + (3 * 3600 * 1000));

  const startDate = new Date('2026-12-31T23:59:00+03:00');
  const freezeDate = new Date('2027-12-30T23:59:00+03:00');

  if (turkeyTime < startDate) {
    return {
      weekNumber: 1,
      startDateStr: '31 Aralık 2026 Perşembe',
      endDateStr: '7 Ocak 2027 Perşembe'
    };
  }

  if (turkeyTime >= freezeDate) {
    return {
      weekNumber: 52,
      startDateStr: '23 Aralık 2027 Perşembe',
      endDateStr: '30 Aralık 2027 Perşembe'
    };
  }

  const diffMs = turkeyTime.getTime() - startDate.getTime();
  const oneWeekMs = 7 * 24 * 60 * 60 * 1000;
  const elapsedWeeks = Math.floor(diffMs / oneWeekMs);
  const weekNumber = Math.min(Math.max(1, elapsedWeeks + 1), 52);

  const weekStartMs = startDate.getTime() + (weekNumber - 1) * oneWeekMs;
  const weekEndMs = weekStartMs + oneWeekMs;

  const formatDate = (ms: number) => {
    return new Date(ms).toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Europe/Istanbul'
    }) + ' Perşembe';
  };

  return {
    weekNumber,
    startDateStr: formatDate(weekStartMs),
    endDateStr: formatDate(weekEndMs)
  };
}

/**
 * Calculates current Juz for a participant given their startJuz and current week number.
 * currentJuz = ((startJuz - 1 + (currentWeek - 1)) % 30) + 1
 */
export function calculateCurrentJuz(startJuz: number, weekNumber: number): number {
  return ((startJuz - 1 + (weekNumber - 1)) % 30) + 1;
}

export function toTurkishLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

export function foldTurkishChars(text: string): string {
  return toTurkishLower(text)
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u');
}

export function filterHatimParticipants(
  participants: readonly HatimParticipant[],
  activeWeek: number,
  searchQuery: string
): HatimParticipant[] {
  const query = toTurkishLower(searchQuery.trim().replace(/\s+/g, ' '));
  if (!query) return [...participants];

  return participants.filter((p) => {
    const currentJuz = calculateCurrentJuz(p.startJuz, activeWeek);
    const normalizedName = toTurkishLower(p.name);
    const foldedName = foldTurkishChars(p.name);

    const matchesName = normalizedName.includes(query) || foldedName.includes(query);

    const currentJuzLabel = `${currentJuz}. cüz`;
    const matchesJuz =
      `${currentJuz}` === query ||
      currentJuzLabel.includes(query) ||
      foldTurkishChars(currentJuzLabel).includes(query);

    const startJuzLabel = `${p.startJuz}. cüz`;
    const matchesStart =
      `${p.startJuz}` === query ||
      startJuzLabel.includes(query) ||
      foldTurkishChars(startJuzLabel).includes(query);

    return matchesName || matchesJuz || matchesStart;
  });
}

