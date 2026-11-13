import test from 'node:test';
import assert from 'node:assert/strict';
import { getTodayLesson, getNextFeaturedLesson, validateContactForm } from './schedule';
import { WEEKLY_LESSONS } from '../data/mockData';

test('WEEKLY_LESSONS has exactly 7 days in order', () => {
  assert.equal(WEEKLY_LESSONS.length, 7);
  const days = WEEKLY_LESSONS.map((l) => l.day);
  assert.deepEqual(days, ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']);
});

test('getTodayLesson returns correct lesson for Thursday (Perşembe)', () => {
  // 2026-11-12 is Thursday
  const thursday = new Date('2026-11-12T14:00:00');
  const lesson = getTodayLesson(WEEKLY_LESSONS, thursday);
  assert.equal(lesson.day, 'Perşembe');
  assert.equal(lesson.time, '20:00');
  assert.equal(lesson.title, 'Umumi Ders');
  assert.equal(lesson.location, 'Ana Vakıf');
});

test('getTodayLesson returns correct lesson for Monday (Pazartesi)', () => {
  // 2026-11-09 is Monday
  const monday = new Date('2026-11-09T10:00:00');
  const lesson = getTodayLesson(WEEKLY_LESSONS, monday);
  assert.equal(lesson.day, 'Pazartesi');
  assert.equal(lesson.time, '20:00');
  assert.equal(lesson.title, 'Nursite & Gönen');
});

test('getTodayLesson returns correct lesson for Sunday (Pazar)', () => {
  // 2026-11-15 is Sunday
  const sunday = new Date('2026-11-15T20:00:00');
  const lesson = getTodayLesson(WEEKLY_LESSONS, sunday);
  assert.equal(lesson.day, 'Pazar');
  assert.equal(lesson.time, '20:00');
  assert.equal(lesson.title, 'İhlas Dersi & Ortaokullu');
  assert.equal(lesson.location, 'Ana Vakıf');
});

test('getNextFeaturedLesson handles numeric index correctly', () => {
  const thursdayLesson = getNextFeaturedLesson(WEEKLY_LESSONS, 4);
  assert.equal(thursdayLesson.day, 'Perşembe');
  assert.equal(thursdayLesson.title, 'Umumi Ders');
});

test('validateContactForm correctly detects valid and invalid inputs', () => {
  const invalidResult = validateContactForm({
    name: 'A',
    email: 'bad-email',
    phone: '123',
    subject: 'Bilgi',
    message: 'Kısa'
  });

  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.message);

  const validResult = validateContactForm({
    name: 'Mehmet Ali Yılmaz',
    email: 'katrebandirma@gmail.com',
    phone: '+90 552 801 36 24',
    subject: 'Ders Programı Hakkında',
    message: 'Haftalık umum derslerine ailemle birlikte iştirak etmek istiyorum, bilgi alabilir miyim?'
  });

  assert.equal(validResult.isValid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});
