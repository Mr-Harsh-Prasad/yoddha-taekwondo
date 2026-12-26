import test from 'node:test';
import assert from 'node:assert/strict';
import { getIstBatchStatus } from './batch-status';

// Helper: build UTC Date from IST wall-clock components (UTC = IST - 5h30m)
function istDate(year: number, month: number, day: number, hour: number, minute: number): Date {
  const utcMs = Date.UTC(year, month - 1, day, hour - 5, minute - 30);
  return new Date(utcMs);
}

test('Monday 16:00 IST exact start boundary is in session', () => {
  // 2026-12-28 is a Monday
  const status = getIstBatchStatus(istDate(2026, 12, 28, 16, 0));
  assert.equal(status.state, 'in_session');
  assert.equal(status.isOpenNow, true);
  assert.equal(status.badgeText, 'Batch In Session · Ends 6:30 PM');
  assert.equal(status.istDayShort, 'MON');
});

test('Wednesday 17:45 IST is in session with 45 min left', () => {
  const status = getIstBatchStatus(istDate(2026, 12, 30, 17, 45));
  assert.equal(status.state, 'in_session');
  assert.equal(status.isOpenNow, true);
  assert.match(status.detailText, /45 min remaining/);
});

test('Tuesday 18:30 IST exact closing boundary moves to tomorrow', () => {
  const status = getIstBatchStatus(istDate(2026, 12, 29, 18, 30));
  assert.equal(status.state, 'next_day');
  assert.equal(status.isOpenNow, false);
  assert.equal(status.badgeText, 'Next Session Tomorrow · 4:00 PM');
});

test('Thursday 09:15 IST shows training today', () => {
  const status = getIstBatchStatus(istDate(2026, 12, 31, 9, 15));
  assert.equal(status.state, 'today_upcoming');
  assert.equal(status.isOpenNow, false);
  assert.equal(status.badgeText, 'Training Today · 4:00 PM');
});

test('Saturday 18:31 IST points to Monday next session', () => {
  // 2026-12-26 is Saturday
  const status = getIstBatchStatus(istDate(2026, 12, 26, 18, 31));
  assert.equal(status.state, 'next_monday');
  assert.equal(status.isOpenNow, false);
  assert.equal(status.badgeText, 'Next Session Monday · 4:00 PM');
});

test('Sunday all day is closed and points to Monday', () => {
  // 2026-12-27 is Sunday
  const status = getIstBatchStatus(istDate(2026, 12, 27, 17, 0));
  assert.equal(status.state, 'next_monday');
  assert.equal(status.isOpenNow, false);
  assert.equal(status.istDayShort, 'SUN');
});




