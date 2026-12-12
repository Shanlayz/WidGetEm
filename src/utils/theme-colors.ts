import type { WidgetTheme } from '@/utils/widget-data';

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function getButtonTextColor(theme: WidgetTheme): string {
  return luminance(theme.accent) > 0.45 ? '#000000' : '#FFFFFF';
}
