import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  getWidgetTheme,
  WIDGET_THEMES,
  type WidgetTheme,
  type WidgetThemeId,
} from '@/utils/widget-data';

const STORAGE_KEY = 'widgetem.theme.v1';

type WidgetPreferencesContextValue = {
  ready: boolean;
  theme: WidgetTheme;
  themeId: WidgetThemeId;
  selectTheme: (next: WidgetThemeId) => void;
};

const WidgetPreferencesContext = createContext<WidgetPreferencesContextValue | null>(null);

export function WidgetPreferencesProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<WidgetThemeId>('void');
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

  const value = useMemo(
    () => ({ ready, theme: getWidgetTheme(themeId), themeId, selectTheme }),
    [ready, selectTheme, themeId],
  );

  return (
    <WidgetPreferencesContext.Provider value={value}>
      {children}
    </WidgetPreferencesContext.Provider>
  );
}

export function useWidgetPreferences() {
  const context = useContext(WidgetPreferencesContext);
  if (!context) {
    throw new Error('useWidgetPreferences must be used within WidgetPreferencesProvider');
  }
  return context;
}
