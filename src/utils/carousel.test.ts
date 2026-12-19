import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextCarouselStart,
  prevCarouselStart,
  getWindowItems,
  filterCertificatesByCategory,
  validateContactForm,
} from './carousel';
import { CERTIFICATES } from '../data/portfolioData';

test('carousel wraps forward and backward cleanly', () => {
  assert.equal(nextCarouselStart(0, 6, 5), 1);
  assert.equal(nextCarouselStart(5, 6, 5), 0);
  assert.equal(prevCarouselStart(0, 6, 5), 5);
  assert.equal(prevCarouselStart(2, 6, 5), 1);
});

test('getWindowItems returns circular slice of requested length', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f'];
  assert.deepEqual(getWindowItems(items, 4, 5), ['e', 'f', 'a', 'b', 'c']);
  assert.deepEqual(getWindowItems(['x', 'y'], 1, 5), ['y', 'x']);
});

test('filterCertificatesByCategory returns matching certificates', () => {
  const all = filterCertificatesByCategory(CERTIFICATES, 'All');
  assert.equal(all.length, CERTIFICATES.length);
  assert.ok(all.length >= 30);

  const leadership = filterCertificatesByCategory(CERTIFICATES, 'Leadership');
  assert.ok(leadership.length >= 1);
  assert.ok(leadership.every((item) => item.category === 'Leadership'));
  assert.ok(leadership.some((item) => item.id === 'cert-ut-president'));

  const education = filterCertificatesByCategory(CERTIFICATES, 'Education');
  assert.ok(education.length >= 1);
  assert.ok(education.every((item) => item.category === 'Education'));
  assert.ok(education.some((item) => item.id === 'cert-global-mun-2026'));
});

test('validateContactForm rejects incomplete fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Ambassador Guest',
    email: 'guest@diplomacy.org',
    subject: 'MUN Keynote Invitation',
    message: 'We would love to invite you as a guest speaker at our conference.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
