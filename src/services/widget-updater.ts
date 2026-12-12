import type { WidgetTheme } from '@/utils/widget-data';

let lastError = '';

export function getLastWidgetSyncError(): string {
  return lastError;
}

export type WidgetSyncResult = 'updated' | 'unavailable' | 'error';

export function syncWidgets(_date: Date, _theme: WidgetTheme): WidgetSyncResult {
  return 'unavailable';
}
