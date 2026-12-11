export type WidgetThemeId = 'terminal' | 'paper' | 'cobalt' | 'ember' | 'mint';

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

export function getDotClockProps(date: Date, theme: WidgetTheme): DotClockWidgetProps {
  return {
    hours: String(date.getHours()).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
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
