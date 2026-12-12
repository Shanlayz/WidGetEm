import { StyleSheet, Text, View } from 'react-native';

import { WeatherGlyph } from '@/components/weather-glyph';
import type {
  CurrentWeatherWidgetProps,
  HourlyForecastWidgetProps,
  LockWeatherWidgetProps,
  ModernWeatherCalendarWidgetProps,
  SunTimesWidgetProps,
  WeeklyWeatherWidgetProps,
} from '@/utils/weather-data';

export function CurrentWeatherPreview({ props }: { props: CurrentWeatherWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <View style={styles.locationRow}>
        <Text style={[styles.location, { color: props.secondary }]} numberOfLines={1}>
          {props.locationName.toUpperCase()}
        </Text>
        <WeatherGlyph icon={props.conditionIcon} color={props.accent} size={34} />
      </View>
      <Text style={[styles.temperature, { color: props.foreground }]}>{props.temperature}°</Text>
      <Text style={[styles.condition, { color: props.accent }]}>{props.conditionLabel}</Text>
      <Text style={[styles.detail, { color: props.secondary }]}>
        FEELS {props.apparentTemperature}° · H {props.high}° · L {props.low}°
      </Text>
    </View>
  );
}

export function ModernWeatherCalendarPreview({
  props,
}: {
  props: ModernWeatherCalendarWidgetProps;
}) {
  return (
    <View style={[styles.modernContainer, { backgroundColor: props.background }]}>
      <View style={styles.modernTopRow}>
        <View style={[styles.modernTimeCard, { backgroundColor: props.muted }]}>
          <Text style={[styles.modernWeekday, { color: props.secondary }]}>{props.weekday}</Text>
          <View style={styles.modernTimeRow}>
            <Text style={[styles.modernTime, { color: props.foreground }]}>
              {props.hours}:{props.minutes}
            </Text>
            <Text style={[styles.modernPeriod, { color: props.accent }]}>{props.period}</Text>
          </View>
          <Text style={[styles.modernCondition, { color: props.accent }]} numberOfLines={1}>
            {props.conditionLabel.toUpperCase()}
          </Text>
        </View>
        <View style={styles.modernWeatherCard}>
          <WeatherGlyph icon={props.conditionIcon} color={props.accent} size={28} />
          <Text style={styles.modernTemperature}>{props.temperature}°</Text>
          <Text style={styles.modernRange}>
            H {props.high}°  L {props.low}°
          </Text>
        </View>
      </View>
      <View style={styles.modernWeekRow}>
        {props.days.map((day, index) => (
          <View key={`${day.weekday}-${index}`} style={styles.modernDay}>
            <Text style={[styles.modernDayName, { color: props.secondary }]}>{day.weekday}</Text>
            <View style={[styles.modernDayCircle, day.today && { backgroundColor: props.accent }]}>
              <Text
                style={[
                  styles.modernDayNumber,
                  { color: day.today ? props.background : props.foreground },
                ]}>
                {day.day}
              </Text>
            </View>
            <View
              style={[
                styles.modernDayUnderline,
                { backgroundColor: props.accent, opacity: day.today ? 1 : 0 },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

export function HourlyForecastPreview({ props }: { props: HourlyForecastWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.location, { color: props.secondary }]} numberOfLines={1}>
        NEXT HOURS · {props.locationName.toUpperCase()}
      </Text>
      <View style={styles.hourRow}>
        {props.hours.slice(0, 4).map((hour, index) => (
          <View key={index} style={styles.hourItem}>
            <Text style={[styles.hourLabel, { color: props.secondary }]}>{hour.label}</Text>
            <WeatherGlyph icon={hour.conditionIcon} color={props.accent} size={25} />
            <Text style={[styles.hourTemp, { color: props.foreground }]}>{hour.temperature}°</Text>
            <Text style={[styles.rain, { color: props.secondary }]}>{hour.precipitationProbability}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function WeeklyWeatherPreview({ props }: { props: WeeklyWeatherWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.location, { color: props.secondary }]} numberOfLines={1}>
        THIS WEEK · {props.locationName.toUpperCase()}
      </Text>
      <View style={styles.weekList}>
        {props.days.slice(0, 6).map((day, index) => (
          <View key={index} style={styles.weekRow}>
            <Text style={[styles.weekday, { color: props.foreground }]}>{day.weekday}</Text>
            <WeatherGlyph icon={day.conditionIcon} color={props.accent} size={21} />
            <Text style={[styles.weekTemp, { color: props.secondary }]}>
              {day.high}° / {day.low}°
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function SunTimesPreview({ props }: { props: SunTimesWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.location, { color: props.secondary }]} numberOfLines={1}>
        SUN TIMES · {props.locationName.toUpperCase()}
      </Text>
      <View style={styles.sunRow}>
        <Text style={[styles.sunLabel, { color: props.accent }]}>SUNRISE</Text>
        <Text style={[styles.sunValue, { color: props.foreground }]}>{props.sunrise}</Text>
      </View>
      <View style={styles.sunRow}>
        <Text style={[styles.sunLabel, { color: props.accent }]}>SUNSET</Text>
        <Text style={[styles.sunValue, { color: props.foreground }]}>{props.sunset}</Text>
      </View>
      <Text style={[styles.detail, { color: props.secondary }]}>
        GOLDEN {props.morningGoldenHour} · {props.eveningGoldenHour}
      </Text>
    </View>
  );
}

export function LockWeatherPreview({ props }: { props: LockWeatherWidgetProps }) {
  return (
    <View style={[styles.lockContainer, { backgroundColor: props.background }]}>
      <WeatherGlyph icon={props.conditionIcon} color={props.accent} size={26} />
      <Text style={[styles.lockTemp, { color: props.foreground }]}>{props.temperature}°</Text>
      <Text style={[styles.lockLocation, { color: props.secondary }]} numberOfLines={1}>
        {props.locationName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: 12,
    minHeight: 180,
    padding: 20,
  },
  locationRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  location: {
    flex: 1,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  temperature: {
    fontSize: 52,
    fontWeight: '300',
    lineHeight: 58,
    fontVariant: ['tabular-nums'],
  },
  condition: {
    fontSize: 12,
    fontWeight: '700',
  },
  detail: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
  },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  hourItem: {
    alignItems: 'center',
    gap: 5,
  },
  hourLabel: {
    fontSize: 8,
    fontWeight: '600',
  },
  hourTemp: {
    fontSize: 16,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  rain: {
    fontSize: 8,
  },
  weekList: {
    gap: 10,
  },
  weekRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  weekday: {
    fontSize: 11,
    fontWeight: '700',
    width: 36,
  },
  weekTemp: {
    flex: 1,
    fontSize: 11,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  sunRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sunLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sunValue: {
    fontSize: 18,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  modernContainer: {
    gap: 12,
    minHeight: 210,
    padding: 14,
  },
  modernTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  modernTimeCard: {
    flex: 1,
    gap: 8,
    height: 108,
    justifyContent: 'center',
    borderRadius: 18,
    padding: 14,
  },
  modernWeekday: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  modernTimeRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    gap: 5,
  },
  modernTime: {
    fontFamily: 'monospace',
    fontSize: 28,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  modernPeriod: {
    fontSize: 11,
    fontWeight: '700',
  },
  modernCondition: {
    fontSize: 8,
    fontWeight: '700',
  },
  modernWeatherCard: {
    alignItems: 'center',
    backgroundColor: '#F4F4F5',
    borderRadius: 18,
    gap: 5,
    height: 108,
    justifyContent: 'center',
    width: 108,
  },
  modernTemperature: {
    color: '#18181B',
    fontSize: 25,
    fontWeight: '700',
  },
  modernRange: {
    color: '#52525B',
    fontSize: 8,
    fontWeight: '600',
  },
  modernWeekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modernDay: {
    alignItems: 'center',
    flex: 1,
    gap: 5,
  },
  modernDayName: {
    fontSize: 8,
    fontWeight: '600',
  },
  modernDayCircle: {
    alignItems: 'center',
    borderRadius: 15,
    height: 29,
    justifyContent: 'center',
    width: 29,
  },
  modernDayNumber: {
    fontSize: 11,
    fontWeight: '600',
  },
  modernDayUnderline: {
    borderRadius: 1,
    height: 2,
    width: 22,
  },
  lockContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 100,
    padding: 12,
  },
  lockTemp: {
    fontSize: 22,
    fontWeight: '700',
  },
  lockLocation: {
    fontSize: 9,
    fontWeight: '600',
  },
});
