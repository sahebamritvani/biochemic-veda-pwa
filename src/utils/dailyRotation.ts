import { Language } from '../types';

/**
 * Returns local calendar Date shifted by `dayOffset` days (0 = Today).
 */
export function getOffsetLocalDate(dayOffset = 0): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset);
}

/**
 * Computes a deterministic non-negative index for a local calendar date,
 * rotating cleanly every day at 12:00 AM local midnight without UTC/DST drift.
 */
export function getDatewiseRotatingIndex(total: number, dayOffset = 0): number {
  if (total <= 0) return 0;
  const target = getOffsetLocalDate(dayOffset);
  const utcDayNumber = Math.floor(
    Date.UTC(target.getFullYear(), target.getMonth(), target.getDate()) / 86400000
  );
  return ((utcDayNumber % total) + total) % total;
}

/**
 * Returns milliseconds remaining until the next local 12:00 AM midnight.
 */
export function getMsUntilNextLocalMidnight(): number {
  const now = new Date();
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    150
  );
  return Math.max(1000, nextMidnight.getTime() - now.getTime());
}

export function formatLocalDateLabel(dayOffset: number, lang: Language): string {
  const target = getOffsetLocalDate(dayOffset);
  const locale = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';
  return target.toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getLocalDateKey(dayOffset = 0): string {
  const d = getOffsetLocalDate(dayOffset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}
