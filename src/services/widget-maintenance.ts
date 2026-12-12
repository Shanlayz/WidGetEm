export type WidgetMaintenanceStatus = 'scheduled' | 'restricted' | 'unavailable' | 'error';

export async function ensureWidgetMaintenance(): Promise<WidgetMaintenanceStatus> {
  return 'unavailable';
}
