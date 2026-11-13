import test from 'node:test';
import assert from 'node:assert/strict';
import {
  READING_CAMP_PROGRAMS,
  CAMP_ACTIVITIES,
  hasValidYear,
  formatCampDuration,
  formatTargetAudience
} from './camps';

test('READING_CAMP_PROGRAMS contains exactly 9 programs', () => {
  assert.equal(READING_CAMP_PROGRAMS.length, 9);
});

test('Every program has a title ending with Programı and non-empty images', () => {
  for (const prog of READING_CAMP_PROGRAMS) {
    assert.ok(prog.title.endsWith('Programı'), `Title should end with Programı: ${prog.title}`);
    assert.ok(Array.isArray(prog.images), `Images should be an array for ${prog.title}`);
    assert.ok(prog.images.length >= 1, `Images should not be empty for ${prog.title}`);
    for (const img of prog.images) {
      assert.match(img, /^\/images\/kamplar\/\d+\.jpg$/, `Invalid image path format: ${img}`);
    }
  }
});

test('CAMP_ACTIVITIES has exactly the 5 specified items in order', () => {
  const expected = [
    "Kur'an Okuma",
    "Risale-i Nur Okuma",
    "Teheccüd",
    "Mütalaalar",
    "Gezi - Kültür Programı"
  ];
  assert.deepEqual(CAMP_ACTIVITIES, expected);
});

test('hasValidYear correctly handles presence and emptiness', () => {
  assert.equal(hasValidYear('2023-2024'), true);
  assert.equal(hasValidYear(''), false);
  assert.equal(hasValidYear('   '), false);
  assert.equal(hasValidYear(undefined), false);
});

test('formatCampDuration and formatTargetAudience return exact requested labels', () => {
  assert.equal(formatCampDuration(), '7 Gün Yatılı');
  assert.equal(formatTargetAudience(), 'Üniversite Öğrencileri');
});
