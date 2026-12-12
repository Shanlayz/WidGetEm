import AsyncStorage from '@react-native-async-storage/async-storage';
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { loadWeatherForMaintenance } from '@/services/weather-cache';
import { syncWeatherWidgets } from '@/services/weather-updater';
import { syncWidgets } from '@/services/widget-updater';
import { getWidgetTheme } from '@/utils/widget-data';

export const WIDGET_MAINTENANCE_TASK = 'widgetem.widget-maintenance';

export type WidgetMaintenanceStatus = 'scheduled' | 'restricted' | 'unavailable' | 'error';

TaskManager.defineTask(WIDGET_MAINTENANCE_TASK, async () => {
  try {
    const storedTheme = await AsyncStorage.getItem('widgetem.theme.v1');
    const theme = getWidgetTheme(storedTheme ?? 'void');
    const weatherPromise = loadWeatherForMaintenance().catch(() => null);
    const coreResult = await syncWidgets(new Date(), theme);
    const weather = await weatherPromise;
    const weatherResult = weather
      ? await syncWeatherWidgets(weather, theme)
      : 'unavailable';

    if (coreResult !== 'updated' || weatherResult !== 'updated') {
      return BackgroundTask.BackgroundTaskResult.Failed;
    }
    await AsyncStorage.setItem('widgetem.maintenance.last-run.v1', new Date().toISOString());
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch (error) {
    console.warn('Widget maintenance failed', error);
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function ensureWidgetMaintenance(): Promise<WidgetMaintenanceStatus> {
  try {
    const status = await BackgroundTask.getStatusAsync();
    if (status === BackgroundTask.BackgroundTaskStatus.Restricted) {
      return 'restricted';
    }

    const registered = await TaskManager.isTaskRegisteredAsync(WIDGET_MAINTENANCE_TASK);
    if (!registered) {
      await BackgroundTask.registerTaskAsync(WIDGET_MAINTENANCE_TASK, {
        minimumInterval: 15,
      });
    }
    return 'scheduled';
  } catch (error) {
    console.warn('Unable to schedule widget maintenance', error);
    return 'error';
  }
}
