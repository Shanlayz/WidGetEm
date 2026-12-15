import { requireOptionalNativeModule } from 'expo';

import type { WidgetTheme } from '@/utils/widget-data';

let lastError = '';

export function getLastWidgetSyncError(): string {
  return lastError;
}

export async function syncWidgets(
  _date: Date,
  theme: WidgetTheme,
): Promise<'updated' | 'unavailable' | 'error'> {
  const widgetsModule = requireOptionalNativeModule('WidgetemData');
  if (!widgetsModule) {
    lastError = 'Native widget data is unavailable. Open Widgetem in the signed development build.';
    return 'unavailable';
  }

  try {
    widgetsModule.setTheme(theme.id);
    const storedTheme = widgetsModule.getValue('theme');
    if (storedTheme !== theme.id) {
      throw new Error(`Theme was not saved. Expected ${theme.id}, received ${String(storedTheme)}.`);
    }
    widgetsModule.reloadAllWidgets();
    lastError = '';
    return 'updated';
  } catch (error) {
    lastError = error instanceof Error ? error.message : String(error);
    console.warn('Unable to update native widgets', error);
    return 'error';
  }
}
