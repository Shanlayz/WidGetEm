import { Text } from 'react-native';

const GLYPHS: Record<string, string> = {
  'sun.max.fill': '☀',
  'cloud.fill': '☁',
  'cloud.rain.fill': '☂',
  'cloud.snow.fill': '❄',
  'cloud.bolt.rain.fill': '⚡',
  'cloud.fog.fill': '≋',
  wind: '↝',
};

export function WeatherGlyph({
  icon,
  color,
  size = 28,
}: {
  icon: string;
  color: string;
  size?: number;
}) {
  return (
    <Text style={{ color, fontSize: size, lineHeight: size + 4 }} accessibilityElementsHidden>
      {GLYPHS[icon] ?? GLYPHS['cloud.fill']}
    </Text>
  );
}
