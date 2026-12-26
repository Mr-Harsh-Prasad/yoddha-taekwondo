import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAcademyJsonLd,
  getBeltProgressState,
  getMapsDirectionsUrl,
  serializeSafeJsonLd,
} from './site-utils';
import { SITE_CONFIG } from '../config/site';

test('getMapsDirectionsUrl builds encoded destination URL when override is null', () => {
  const url = getMapsDirectionsUrl(null, 'Polo Field Indoor Hall, Darbhanga');
  assert.ok(url.startsWith('https://www.google.com/maps/dir/?api=1&destination='));
  assert.ok(url.includes('Polo%20Field%20Indoor%20Hall'));
});

test('getMapsDirectionsUrl honors explicit override when provided', () => {
  const custom = 'https://maps.app.goo.gl/example123';
  assert.equal(getMapsDirectionsUrl(custom), custom);
});

test('getBeltProgressState maps progress cleanly across all 6 belt ranks', () => {
  assert.equal(getBeltProgressState(0).label, 'White');
  assert.equal(getBeltProgressState(0.25).label, 'Yellow');
  assert.equal(getBeltProgressState(0.4).label, 'Green');
  assert.equal(getBeltProgressState(0.6).label, 'Blue');
  assert.equal(getBeltProgressState(0.75).label, 'Red');
  assert.equal(getBeltProgressState(1).label, 'Black');
  assert.equal(getBeltProgressState(-0.5).label, 'White');
  assert.equal(getBeltProgressState(2).label, 'Black');
});

test('serializeSafeJsonLd escapes opening angle brackets', () => {
  const safe = serializeSafeJsonLd({ text: '</script><script>alert(1)</script>' });
  assert.equal(safe.includes('<'), false);
  assert.ok(safe.includes('\\u003c/script>'));
});

test('buildAcademyJsonLd contains accurate SportsActivityLocation and matching FAQPage', () => {
  const ld = buildAcademyJsonLd('https://yoddha.example') as {
    '@graph': Array<Record<string, unknown>>;
  };
  assert.equal(ld['@graph'].length, 2);

  const location = ld['@graph'][0];
  assert.equal(location['@type'], 'SportsActivityLocation');
  assert.equal(location.name, SITE_CONFIG.name);
  assert.equal(location.telephone, undefined); // Must not fabricate phone

  const rating = location.aggregateRating as { ratingValue: string; reviewCount: number };
  assert.equal(rating.ratingValue, '5.0');
  assert.equal(rating.reviewCount, 6);

  const faq = ld['@graph'][1];
  assert.equal(faq['@type'], 'FAQPage');
  const mainEntity = faq.mainEntity as Array<{ name: string }>;
  assert.equal(mainEntity.length, SITE_CONFIG.faqs.length);
  assert.equal(mainEntity[0].name, SITE_CONFIG.faqs[0].question);
});




