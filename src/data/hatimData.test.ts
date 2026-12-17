import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HATIM_PARTICIPANTS,
  calculateCurrentJuz,
  filterHatimParticipants,
} from './hatimData';

const EXPECTED_NAMES = [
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

test('HATIM_PARTICIPANTS has exactly 30 entries in requested order with startJuz 1..30', () => {
  assert.equal(HATIM_PARTICIPANTS.length, 30);
  HATIM_PARTICIPANTS.forEach((participant, index) => {
    const expectedNumber = index + 1;
    assert.equal(participant.id, expectedNumber);
    assert.equal(participant.startJuz, expectedNumber);
    assert.equal(participant.name, EXPECTED_NAMES[index]);
  });
});

test('calculateCurrentJuz preserves weekly rotation and wrap-around', () => {
  assert.equal(calculateCurrentJuz(1, 1), 1);
  assert.equal(calculateCurrentJuz(30, 1), 30);
  assert.equal(calculateCurrentJuz(1, 2), 2);
  assert.equal(calculateCurrentJuz(30, 2), 1);
  assert.equal(calculateCurrentJuz(16, 16), 1);
  assert.equal(calculateCurrentJuz(30, 31), 30);
});

test('filterHatimParticipants handles Turkish characters and case sensitivity accurately', () => {
  assert.equal(filterHatimParticipants(HATIM_PARTICIPANTS, 1, '').length, 30);
  assert.equal(filterHatimParticipants(HATIM_PARTICIPANTS, 1, '   ').length, 30);

  // Uppercase Turkish İ and I
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'TİRYAK').map((p) => p.name),
    ['Soner Tiryak']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'YILDIZ').map((p) => p.name),
    ['Selvet Yıldız']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'ABDÜLKERİM').map((p) => p.name),
    ['Abdülkerim Allahverdi']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'TAŞÇI').map((p) => p.name),
    ['Nuri Taşçı']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'ÇÖZEL').map((p) => p.name),
    ['Enes Çözel']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'ÖĞÜT').map((p) => p.name),
    ['Mehmet Öğüt']
  );

  // ASCII-folded fallback for users typing without Turkish diacritics
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'yasar').map((p) => p.name),
    ['Yaşar Özcan']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'tasci').map((p) => p.name),
    ['Nuri Taşçı']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'yildirim').map((p) => p.name),
    ['Yıldırım As']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'sen').map((p) => p.name),
    ['Mustafa Şen']
  );

  // Juz filtering on week 2 (participant 1 has currentJuz = 2, participant 2 has startJuz = 2)
  const juzTwoMatches = filterHatimParticipants(HATIM_PARTICIPANTS, 2, '2').map((p) => p.name);
  assert.ok(juzTwoMatches.includes('Yaşar Özcan'));
  assert.ok(juzTwoMatches.includes('Hasan Arkan'));
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, '30').map((p) => p.name),
    ['Yusuf Mencik']
  );
  assert.deepEqual(
    filterHatimParticipants(HATIM_PARTICIPANTS, 1, '30. CÜZ').map((p) => p.name),
    ['Yusuf Mencik']
  );
  assert.equal(filterHatimParticipants(HATIM_PARTICIPANTS, 1, 'Bulunmayan İsim').length, 0);
});
