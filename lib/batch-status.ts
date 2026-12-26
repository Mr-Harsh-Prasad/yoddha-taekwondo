export type BatchState = 'in_session' | 'today_upcoming' | 'next_day' | 'next_monday';

export interface IstBatchStatus {
  state: BatchState;
  badgeText: string;
  detailText: string;
  istTimeFormatted: string;
  istDayShort: string;
  isOpenNow: boolean;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Computes live Yoddha Taekwondo Academy batch status strictly in Asia/Kolkata (IST).
 * Training hours: Monday–Saturday, 16:00–18:30 IST. Sunday closed.
 */
export function getIstBatchStatus(now: Date): IstBatchStatus {
  const partsFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = partsFormatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourNum = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minuteNum = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1; // 0 = Sun, 1 = Mon ... 6 = Sat
  const normalizedHour = hourNum === 24 ? 0 : hourNum;
  const totalMinutes = normalizedHour * 60 + minuteNum;

  const startMinutes = 16 * 60; // 4:00 PM
  const endMinutes = 18 * 60 + 30; // 6:30 PM

  const displayTimeFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const istTimeFormatted = displayTimeFormatter.format(now).toUpperCase();

  // Sunday (closed all day)
  if (dayIndex === 0) {
    return {
      state: 'next_monday',
      badgeText: 'Next Session Monday · 4:00 PM',
      detailText: 'Sunday closed · Evening batch resumes Monday',
      istTimeFormatted,
      istDayShort: weekdayStr.toUpperCase(),
      isOpenNow: false,
    };
  }

  // Monday–Saturday in session (16:00 <= t < 18:30)
  if (totalMinutes >= startMinutes && totalMinutes < endMinutes) {
    const remaining = endMinutes - totalMinutes;
    return {
      state: 'in_session',
      badgeText: 'Batch In Session · Ends 6:30 PM',
      detailText: `${remaining} min remaining today at Polo Field Indoor Hall`,
      istTimeFormatted,
      istDayShort: weekdayStr.toUpperCase(),
      isOpenNow: true,
    };
  }

  // Monday–Saturday before 4:00 PM
  if (totalMinutes < startMinutes) {
    return {
      state: 'today_upcoming',
      badgeText: 'Training Today · 4:00 PM',
      detailText: 'Evening batch runs 4:00 PM – 6:30 PM IST',
      istTimeFormatted,
      istDayShort: weekdayStr.toUpperCase(),
      isOpenNow: false,
    };
  }

  // Saturday after 6:30 PM -> next Monday
  if (dayIndex === 6) {
    return {
      state: 'next_monday',
      badgeText: 'Next Session Monday · 4:00 PM',
      detailText: 'Today’s batch ended · Sunday closed',
      istTimeFormatted,
      istDayShort: weekdayStr.toUpperCase(),
      isOpenNow: false,
    };
  }

  // Monday–Friday after 6:30 PM -> tomorrow 4:00 PM
  return {
    state: 'next_day',
    badgeText: 'Next Session Tomorrow · 4:00 PM',
    detailText: 'Today’s evening session has concluded',
    istTimeFormatted,
    istDayShort: weekdayStr.toUpperCase(),
    isOpenNow: false,
  };
}




