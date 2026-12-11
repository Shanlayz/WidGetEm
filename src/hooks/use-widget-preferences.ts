import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import { getWidgetTheme, WIDGET_THEMES, type WidgetThemeId } from '@/utils/widget-data';

const STORAGE_KEY = 'widgetem.theme.v1';

export function useWidgetPreferences() {
  const [themeId, setThemeId] = useState<WidgetThemeId>('terminal');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (mounted && WIDGET_THEMES.some((theme) => theme.id === stored)) {
          setThemeId(stored as WidgetThemeId);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) {
          setReady(true);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const selectTheme = useCallback((next: WidgetThemeId) => {
    setThemeId(next);
    void AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  }, []);

  return {
    ready,
    theme: getWidgetTheme(themeId),
    themeId,
    selectTheme,
  };
}
