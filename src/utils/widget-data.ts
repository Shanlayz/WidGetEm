export type WidgetThemeId = 'void' | 'terminal' | 'paper' | 'cobalt' | 'ember' | 'mint';

export type WidgetTheme = {
  id: WidgetThemeId;
  name: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export const WIDGET_THEMES: WidgetTheme[] = [
  {
    id: 'void',
    name: 'Void',
    accent: '#FF3B30',
    background: '#000000',
    foreground: '#F5F5F5',
    muted: '#2C2C2E',
    secondary: '#A1A1AA',
  },
  {
    id: 'terminal',
    name: 'Terminal',
    accent: '#A3E635',
    background: '#090B10',
    foreground: '#F4F4F5',
    muted: '#27272A',
    secondary: '#A1A1AA',
  },
  {
    id: 'paper',
    name: 'Paper',
    accent: '#DC2626',
    background: '#F4F1EA',
    foreground: '#1C1917',
    muted: '#D6D3D1',
    secondary: '#57534E',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    accent: '#60A5FA',
    background: '#0F172A',
    foreground: '#EFF6FF',
    muted: '#1E3A5F',
    secondary: '#93C5FD',
  },
  {
    id: 'ember',
    name: 'Ember',
    accent: '#FB923C',
    background: '#1C1310',
    foreground: '#FFF7ED',
    muted: '#4A2A1B',
    secondary: '#FDBA74',
  },
  {
    id: 'mint',
    name: 'Mint',
    accent: '#34D399',
    background: '#071A17',
    foreground: '#ECFDF5',
    muted: '#123C34',
    secondary: '#6EE7B7',
  },
];

export type DotClockWidgetProps = {
  hours: string;
  minutes: string;
  period: string;
  weekday: string;
  date: number;
  month: number;
  dateLabel: string;
  dayLabel: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type YearProgressWidgetProps = {
  year: number;
  percent: number;
  progress: number;
  daysElapsed: number;
  daysTotal: number;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type CalendarDay = {
  day: number;
  today: boolean;
  current: boolean;
};

export type RetroCalendarWidgetProps = {
  monthLabel: string;
  weekdays: string[];
  days: CalendarDay[];
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export function getWidgetTheme(id: string): WidgetTheme {
  return WIDGET_THEMES.find((theme) => theme.id === id) ?? WIDGET_THEMES[0];
}

export function getTwelveHour(date: Date): number {
  return date.getHours() % 12 || 12;
}

export function getMinuteTimelineDates(date: Date): Date[] {
  const start = new Date(date);
  start.setSeconds(0, 0);
  return Array.from({ length: 1441 }, (_, index) => new Date(start.getTime() + index * 60000));
}

export function getDailyTimelineDates(date: Date): Date[] {
  return Array.from({ length: 32 }, (_, index) =>
    index === 0
      ? new Date(date)
      : new Date(date.getFullYear(), date.getMonth(), date.getDate() + index),
  );
}

export function getDotClockProps(date: Date, theme: WidgetTheme): DotClockWidgetProps {
  return {
    hours: String(getTwelveHour(date)).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
    period: date.getHours() >= 12 ? 'pm' : 'am',
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
    date: date.getDate(),
    month: date.getMonth() + 1,
    dateLabel: `${date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()} ${date.getDate()}.${date.getMonth() + 1}`,
    dayLabel: date
      .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      .toUpperCase(),
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getYearProgressProps(date: Date, theme: WidgetTheme): YearProgressWidgetProps {
  const year = date.getFullYear();
  const start = new Date(year, 0, 1);
  const today = new Date(year, date.getMonth(), date.getDate());
  const daysElapsed = Math.round((today.getTime() - start.getTime()) / 86400000) + 1;
  const daysTotal = Math.round((new Date(year + 1, 0, 1).getTime() - start.getTime()) / 86400000);
  const progress = daysElapsed / daysTotal;

  return {
    year,
    percent: Math.floor(progress * 100),
    progress,
    daysElapsed,
    daysTotal,
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getRetroCalendarProps(date: Date, theme: WidgetTheme): RetroCalendarWidgetProps {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: CalendarDay[] = Array.from({ length: firstWeekday }, () => ({
    day: 0,
    today: false,
    current: false,
  }));

  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push({ day, today: day === date.getDate(), current: true });
  }

  while (days.length < 42) {
    days.push({ day: 0, today: false, current: false });
  }

  return {
    monthLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase(),
    weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    days,
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export type MorseClockWidgetProps = {
  hours: string;
  minutes: string;
  morseHours: string;
  morseMinutes: string;
  period: string;
  weekday: string;
  dateLabel: string;
  dayLabel: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type MinimalDateTimeWidgetProps = {
  hours: string;
  minutes: string;
  dayLabel: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type DayloaderWidgetProps = {
  percent: number;
  progress: number;
  hoursElapsed: number;
  minutesElapsed: number;
  durationMinutes: number;
  startLabel: string;
  endLabel: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type MiniCalendarDay = CalendarDay & {
  weekday: string;
};

export type MinimalCalendarWidgetProps = {
  monthLabel: string;
  weekdays: string[];
  days: MiniCalendarDay[];
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type MonthProgressWidgetProps = {
  monthLabel: string;
  percent: number;
  progress: number;
  daysElapsed: number;
  daysTotal: number;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

const MORSE_DIGITS = ['-----', '.----', '..---', '...--', '....-', '.....', '-....', '--...', '---..', '----.'];

function toMorse(value: number): string {
  return String(value)
    .padStart(2, '0')
    .split('')
    .map((digit) => MORSE_DIGITS[Number(digit)])
    .join(' ');
}

export function getMorseClockProps(date: Date, theme: WidgetTheme): MorseClockWidgetProps {
  return {
    hours: String(getTwelveHour(date)).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
    morseHours: toMorse(getTwelveHour(date)),
    morseMinutes: toMorse(date.getMinutes()),
    period: date.getHours() >= 12 ? 'pm' : 'am',
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
    dateLabel: `${date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()} ${date.getDate()}.${date.getMonth() + 1}`,
    dayLabel: date
      .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      .toUpperCase(),
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getMinimalDateTimeProps(date: Date, theme: WidgetTheme): MinimalDateTimeWidgetProps {
  return {
    hours: String(date.getHours()).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
    dayLabel: date
      .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
      .toUpperCase(),
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getDayloaderProps(
  date: Date,
  theme: WidgetTheme,
  startHour = 0,
  endHour = 24,
): DayloaderWidgetProps {
  const currentMinutes = date.getHours() * 60 + date.getMinutes();
  const startMinutes = startHour * 60;
  const endMinutes = endHour * 60;
  const durationMinutes = Math.max(endMinutes - startMinutes, 1);
  const elapsed = Math.min(Math.max(currentMinutes - startMinutes, 0), durationMinutes);
  const progress = elapsed / durationMinutes;

  return {
    percent: Math.floor(progress * 100),
    progress,
    hoursElapsed: Math.floor(progress * 24),
    minutesElapsed: elapsed,
    durationMinutes,
    startLabel: `${String(startHour).padStart(2, '0')}:00`,
    endLabel: `${String(endHour).padStart(2, '0')}:00`,
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getMinimalCalendarProps(date: Date, theme: WidgetTheme): MinimalCalendarWidgetProps {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay());
  const days = Array.from({ length: 14 }, (_, index) => {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
    const today =
      day.getFullYear() === date.getFullYear() &&
      day.getMonth() === date.getMonth() &&
      day.getDate() === date.getDate();

    return {
      day: day.getDate(),
      weekday: day.toLocaleDateString('en-US', { weekday: 'narrow' }),
      today,
      current: true,
    };
  });

  return {
    monthLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase(),
    weekdays: days.slice(0, 7).map((day) => day.weekday),
    days,
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getMonthProgressProps(date: Date, theme: WidgetTheme): MonthProgressWidgetProps {
  const daysTotal = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const daysElapsed = date.getDate();
  const progress = daysElapsed / daysTotal;

  return {
    monthLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase(),
    percent: Math.floor(progress * 100),
    progress,
    daysElapsed,
    daysTotal,
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}
