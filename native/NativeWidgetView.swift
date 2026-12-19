import SwiftUI
import WidgetKit

@available(iOS 17.0, *)
struct NativeWidgetView: View {
  let name: String
  let date: Date
  let theme: String?
  let isMedium: Bool
  var startHour: Int = 7
  var endHour: Int = 22

  private var isSmall: Bool { !isMedium }
  private var isLockWidget: Bool { name.hasPrefix("Lock") }
  private var palette: NativePalette {
    NativePalette.theme(theme ?? WidgetemShared.currentTheme())
  }

  var body: some View {
    Group {
      switch name {
      case "DotClock": dotClock
      case "YearProgress": yearProgress
      case "RetroCalendar": retroCalendar
      case "MorseClock": morseClock
      case "MinimalDateTime": minimalDateTime
      case "Dayloader": dayloader
      case "MinimalCalendar": minimalCalendar
      case "MonthProgress": monthProgress
      case "CurrentWeather": currentWeather
      case "ModernWeatherCalendar": modernWeatherCalendar
      case "HourlyForecast": hourlyForecast
      case "WeeklyWeather": weeklyWeather
      case "SunTimes": sunTimes
      case "LockWeather": lockWeather
      case "LockClock": lockClock
      case "LockYearProgress": lockYearProgress
      case "LockCalendar": lockCalendar
      default: EmptyView()
      }
    }
    .containerBackground(isLockWidget ? Color.clear : palette.background, for: .widget)
  }

  private var dotClock: some View {
    let characters = Array("\(nativeHour(date)):\(nativeMinutes(date))\(nativePeriod(date))")
    return VStack(spacing: isMedium ? 16 : 10) {
      Text(nativeWeekday(date))
        .font(.system(size: isMedium ? 11 : 9, weight: .bold, design: .monospaced))
        .foregroundStyle(palette.foreground)
      HStack(spacing: isMedium ? 6 : 3) {
        ForEach(Array(characters.enumerated()), id: \.offset) { index, character in
          NativeDotCharacter(character: character, size: isMedium ? 6 : 3,
                             accent: palette.accent, muted: palette.muted)
        }
      }
      HStack(spacing: 16) {
        NativeDateCard(value: nativeDay(date), label: "DATE", palette: palette,
                       width: isMedium ? 72 : 56, height: isMedium ? 48 : 38)
        NativeDateCard(value: nativeMonth(date), label: "MONTH", palette: palette,
                       width: isMedium ? 72 : 56, height: isMedium ? 48 : 38)
      }
    }
    .padding(12)
  }

  private var morseClock: some View {
    VStack(alignment: .leading, spacing: 5) {
      Text("MORSE")
        .font(.system(size: 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
      HStack(alignment: .lastTextBaseline, spacing: 8) {
        Text("\(nativeHour(date)):\(nativeMinutes(date))")
          .font(.system(size: 24, weight: .bold, design: .monospaced))
          .foregroundStyle(palette.foreground)
        Text(nativePeriod(date))
          .font(.system(size: 11, weight: .semibold))
          .foregroundStyle(palette.secondary)
      }
      Text(nativeDateLabel(date))
        .font(.system(size: 12, weight: .semibold))
        .foregroundStyle(palette.foreground)
      NativeMorseLine(value: nativeMorse(Int(nativeHour24(date)) ?? 0), palette: palette)
      NativeMorseLine(value: nativeMorse(Int(nativeMinutes(date)) ?? 0), palette: palette)
      HStack(spacing: 8) {
        Image(systemName: "bolt.fill").foregroundStyle(palette.secondary)
        ForEach(0..<7) { _ in Circle().fill(palette.accent).frame(width: 5, height: 5) }
      }
      HStack(spacing: 12) {
        NativeLabelDot(color: Color(hex: 0x3B82F6), label: "TODAY", palette: palette)
        NativeLabelDot(color: Color(hex: 0xF59E0B), label: "THIS WEEK", palette: palette)
      }
    }
    .padding(10)
  }

  private var minimalDateTime: some View {
    VStack(alignment: .leading, spacing: 10) {
      Text(nativeWeekday(date))
        .font(.system(size: 10, weight: .semibold))
        .foregroundStyle(palette.secondary)
      Text("\(nativeHour24(date)):\(nativeMinutes(date))")
        .font(.system(size: isMedium ? 36 : 29, weight: .bold, design: .monospaced))
        .foregroundStyle(palette.foreground)
      Text(nativeDateLabel(date))
        .font(.system(size: 12, weight: .medium))
        .foregroundStyle(palette.accent)
    }
    .padding(16)
  }

  private var dayloader: some View {
    let values = nativeDayloaderValues(date, start: startHour, end: endHour)
    return VStack(alignment: .leading, spacing: 10) {
      Text("DAYLOADER")
        .font(.system(size: 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
      Text("\(values.percent)%")
        .font(.system(size: 32, weight: .heavy))
        .foregroundStyle(palette.accent)
      NativeProgressBar(progress: values.fraction, palette: palette)
      HStack {
        Text(values.startLabel)
        Spacer()
        Text(values.endLabel)
      }
      .font(.system(size: 9, weight: .medium))
      .foregroundStyle(palette.secondary)
      Text("\(values.elapsed) OF \(values.duration) MINUTES")
        .font(.system(size: 8, weight: .medium))
        .foregroundStyle(palette.secondary)
    }
    .padding(16)
  }

  private var yearProgress: some View {
    let values = nativeYearProgressValues(date)
    return VStack(alignment: .leading, spacing: 9) {
      Text(nativeYear(date))
        .font(.system(size: 10, weight: .bold))
        .foregroundStyle(palette.secondary)
      Text("\(values.percent)%")
        .font(.system(size: 28, weight: .heavy))
        .foregroundStyle(palette.accent)
      NativeProgressDots(total: values.total, elapsed: values.elapsed,
                         columns: 20, dotSize: isMedium ? 4 : 3, palette: palette)
      Text("\(values.elapsed) OF \(values.total) DAYS")
        .font(.system(size: 8, weight: .medium))
        .foregroundStyle(palette.secondary)
    }
    .padding(12)
  }

  private var monthProgress: some View {
    let values = nativeMonthProgressValues(date)
    return VStack(alignment: .leading, spacing: 10) {
      Text(nativeMonthLabel(date))
        .font(.system(size: 11, weight: .bold))
        .foregroundStyle(palette.accent)
      Text("\(values.percent)%")
        .font(.system(size: 30, weight: .heavy))
        .foregroundStyle(palette.accent)
      NativeProgressDots(total: values.total, elapsed: values.elapsed,
                         columns: 8, dotSize: isMedium ? 7 : 5, palette: palette)
      Text("\(values.elapsed) OF \(values.total) DAYS")
        .font(.system(size: 8, weight: .medium))
        .foregroundStyle(palette.secondary)
    }
    .padding(16)
  }

  private var retroCalendar: some View {
    let days = nativeCalendarDays(date, count: 42)
    return VStack(spacing: 9) {
      Text(nativeMonthLabel(date))
        .font(.system(size: 11, weight: .bold))
        .foregroundStyle(palette.accent)
      Grid(horizontalSpacing: 3, verticalSpacing: 3) {
        GridRow {
          ForEach(Array(["S", "M", "T", "W", "T", "F", "S"].enumerated()), id: \.offset) { _, label in
            Text(label)
              .font(.system(size: 8, weight: .semibold))
              .foregroundStyle(palette.secondary)
              .frame(width: isMedium ? 24 : 17)
          }
        }
        ForEach(0..<6) { week in
          GridRow {
            ForEach(0..<7) { column in
              NativeCalendarCell(day: days[week * 7 + column], palette: palette,
                                 width: isMedium ? 24 : 17, height: isMedium ? 22 : 17)
            }
          }
        }
      }
    }
    .padding(12)
  }

  private var minimalCalendar: some View {
    let days = nativeCalendarDays(date, count: 14)
    return VStack(spacing: 8) {
      Text(nativeMonthLabel(date))
        .font(.system(size: 10, weight: .bold))
        .foregroundStyle(palette.accent)
      ForEach(0..<2) { week in
        HStack(spacing: 5) {
          ForEach(0..<7) { column in
            NativeCalendarCell(day: days[week * 7 + column], palette: palette,
                               width: isMedium ? 27 : 19, height: isMedium ? 27 : 19)
          }
        }
      }
    }
    .padding(12)
  }

  private var currentWeather: some View {
    let weather = WidgetemShared.weather()
    return VStack(alignment: .leading, spacing: 8) {
      HStack(spacing: 8) {
        Image(systemName: weather.conditionIcon).foregroundStyle(palette.accent)
        Text(weather.locationName.uppercased())
          .font(.system(size: 9, weight: .semibold))
          .foregroundStyle(palette.secondary)
      }
      Text("\(Int(weather.temperature.rounded()))°")
        .font(.system(size: 38, weight: .light))
        .foregroundStyle(palette.foreground)
      Text(weather.conditionLabel)
        .font(.system(size: 11, weight: .semibold))
        .foregroundStyle(palette.accent)
      Text("FEELS \(Int(weather.apparentTemperature.rounded()))° · H \(Int(weather.high.rounded()))° · L \(Int(weather.low.rounded()))°")
        .font(.system(size: 8, weight: .medium))
        .foregroundStyle(palette.secondary)
    }
    .padding(12)
  }

  private var modernWeatherCalendar: some View {
    let weather = WidgetemShared.weather()
    return VStack(spacing: 8) {
      HStack(spacing: 12) {
        ZStack {
          RoundedRectangle(cornerRadius: 18).fill(palette.muted)
          VStack(alignment: .leading, spacing: 6) {
            Text(nativeWeekday(date))
              .font(.system(size: 9, weight: .semibold))
              .foregroundStyle(palette.secondary)
            HStack(alignment: .lastTextBaseline, spacing: 5) {
              Text("\(nativeHour(date)):\(nativeMinutes(date))")
                .font(.system(size: 26, weight: .bold, design: .monospaced))
                .foregroundStyle(palette.foreground)
              Text(nativePeriod(date))
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(palette.accent)
            }
            Text(weather.conditionLabel.uppercased())
              .font(.system(size: 8, weight: .semibold))
              .foregroundStyle(palette.accent)
          }
          .padding(12)
        }
        .frame(maxWidth: .infinity)
        .frame(height: 90)
        ZStack {
          RoundedRectangle(cornerRadius: 18).fill(Color(hex: 0xF4F4F5))
          VStack(spacing: 4) {
            Image(systemName: weather.conditionIcon).foregroundStyle(palette.accent)
            Text("\(Int(weather.temperature.rounded()))°")
              .font(.system(size: 24, weight: .bold))
              .foregroundStyle(Color(hex: 0x18181B))
            Text("H \(Int(weather.high.rounded()))°  L \(Int(weather.low.rounded()))°")
              .font(.system(size: 8, weight: .semibold))
              .foregroundStyle(Color(hex: 0x52525B))
          }
        }
        .frame(width: 108, height: 90)
      }
      HStack(spacing: 0) {
        ForEach(nativeWeekDays(date), id: \.offset) { day in
          VStack(spacing: 3) {
            Text(day.weekday)
              .font(.system(size: 8, weight: .semibold))
              .foregroundStyle(palette.secondary)
            ZStack {
              if day.today { Circle().fill(palette.accent) }
              Text("\(day.day)")
                .font(.system(size: 10, weight: day.today ? .bold : .medium))
                .foregroundStyle(day.today ? palette.background : palette.foreground)
            }
            .frame(width: 26, height: 26)
            RoundedRectangle(cornerRadius: 1)
              .fill(palette.accent)
              .frame(width: 20, height: 2)
              .opacity(day.today ? 1 : 0)
          }
          .frame(maxWidth: .infinity)
        }
      }
      .frame(maxWidth: .infinity)
    }
    .padding(10)
  }

  private var hourlyForecast: some View {
    let weather = WidgetemShared.weather()
    return VStack(alignment: .leading, spacing: isSmall ? 8 : 12) {
      Text(isSmall ? "NEXT HOURS" : "NEXT HOURS · \(weather.locationName.uppercased())")
        .font(.system(size: isSmall ? 8 : 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
        .lineLimit(1)
        .minimumScaleFactor(0.75)
      if weather.hourly.isEmpty {
        Text("Forecast unavailable")
          .font(.system(size: 11, weight: .medium))
          .foregroundStyle(palette.secondary)
      } else {
        HStack(spacing: isSmall ? 8 : 12) {
          ForEach(weather.hourly.prefix(isSmall ? 3 : 4), id: \.time) { hour in
            VStack(spacing: 4) {
              Text(nativeShortTime(hour.time))
                .font(.system(size: isSmall ? 7 : 8, weight: .medium))
                .foregroundStyle(palette.secondary)
                .lineLimit(1)
                .minimumScaleFactor(0.75)
              Image(systemName: nativeConditionIcon(hour.weatherCode))
                .foregroundStyle(palette.accent)
              Text("\(Int(hour.temperature.rounded()))°")
                .font(.system(size: isSmall ? 14 : 16, weight: .bold))
                .foregroundStyle(palette.foreground)
                .lineLimit(1)
              Text("\(hour.precipitationProbability)%")
                .font(.system(size: isSmall ? 7 : 8))
                .foregroundStyle(palette.secondary)
                .lineLimit(1)
            }
            .frame(maxWidth: .infinity)
          }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
      }
    }
    .padding(isSmall ? 12 : 16)
  }

  private var weeklyWeather: some View {
    let weather = WidgetemShared.weather()
    return VStack(alignment: .leading, spacing: 10) {
      Text("THIS WEEK · \(weather.locationName.uppercased())")
        .font(.system(size: 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
      if weather.daily.isEmpty {
        Text("Forecast unavailable")
          .font(.system(size: 11, weight: .medium))
          .foregroundStyle(palette.secondary)
      } else {
        ForEach(weather.daily.prefix(6), id: \.date) { day in
          HStack(spacing: 12) {
            Text(nativeWeekdayFromISO(day.date))
              .font(.system(size: 11, weight: .bold))
              .foregroundStyle(palette.foreground)
              .frame(width: 36, alignment: .leading)
            Image(systemName: nativeConditionIcon(day.weatherCode))
              .foregroundStyle(palette.accent)
            Text("\(Int(day.high.rounded()))° / \(Int(day.low.rounded()))°")
              .font(.system(size: 11))
              .foregroundStyle(palette.secondary)
              .frame(maxWidth: .infinity, alignment: .trailing)
          }
        }
      }
    }
    .padding(16)
  }

  private var sunTimes: some View {
    let weather = WidgetemShared.weather()
    return VStack(alignment: .leading, spacing: 12) {
      Text("SUN TIMES · \(weather.locationName.uppercased())")
        .font(.system(size: 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
      NativeSunRow(label: "SUNRISE", value: nativeShortTime(weather.sunrise), palette: palette)
      NativeSunRow(label: "SUNSET", value: nativeShortTime(weather.sunset), palette: palette)
      Text("GOLDEN \(nativeGoldenHour(weather.sunrise, offset: 3600)) · \(nativeGoldenHour(weather.sunset, offset: -3600))")
        .font(.system(size: 8, weight: .medium))
        .foregroundStyle(palette.secondary)
    }
    .padding(16)
  }

  private var lockWeather: some View {
    let weather = WidgetemShared.weather()
    return VStack(spacing: 4) {
      Image(systemName: weather.conditionIcon)
      Text("\(Int(weather.temperature.rounded()))°")
        .font(.system(size: 22, weight: .bold))
      Text(weather.locationName)
        .font(.system(size: 9, weight: .semibold))
        .lineLimit(1)
    }
    .padding(12)
  }

  private var lockClock: some View {
    VStack(spacing: 5) {
      Text("\(nativeHour24(date)):\(nativeMinutes(date))")
        .font(.system(size: 25, weight: .bold, design: .monospaced))
      Text(nativeDateLabel(date))
        .font(.system(size: 10, weight: .medium))
    }
    .padding(12)
  }

  private var lockYearProgress: some View {
    let values = nativeYearProgressValues(date)
    return VStack(spacing: 5) {
      Text("\(values.percent)%")
        .font(.system(size: 25, weight: .heavy))
      Text(nativeYear(date))
        .font(.system(size: 10, weight: .medium))
    }
    .padding(12)
  }

  private var lockCalendar: some View {
    VStack(spacing: 5) {
      Text(nativeMonthLabel(date))
        .font(.system(size: 10, weight: .bold))
      Text("\(nativeDay(date))")
        .font(.system(size: 25, weight: .bold))
    }
    .padding(12)
  }
}

struct NativeDateCard: View {
  let value: Int
  let label: String
  let palette: NativePalette
  let width: CGFloat
  let height: CGFloat

  var body: some View {
    VStack(spacing: 6) {
      ZStack {
        RoundedRectangle(cornerRadius: 12).fill(palette.muted)
        Text("\(value)")
          .font(.system(size: 17, weight: .bold, design: .monospaced))
          .foregroundStyle(palette.foreground)
      }
      .frame(width: width, height: height)
      Text(label)
        .font(.system(size: 8, weight: .semibold, design: .monospaced))
        .foregroundStyle(palette.secondary)
    }
  }
}

struct NativeDotCharacter: View {
  let character: Character
  let size: CGFloat
  let accent: Color
  let muted: Color

  static let patterns: [Character: [String]] = [
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "111", "001", "111"],
    "4": ["101", "101", "111", "001", "001"],
    "5": ["111", "100", "111", "001", "111"],
    "6": ["111", "100", "111", "101", "111"],
    "7": ["111", "001", "010", "010", "010"],
    "8": ["111", "101", "111", "101", "111"],
    "9": ["111", "101", "111", "001", "111"],
    ":": ["0", "1", "0", "1", "0"],
    "a": ["000", "010", "101", "111", "101"],
    "m": ["000", "110", "111", "111", "101"],
    "p": ["000", "110", "101", "110", "100"]
  ]

  var body: some View {
    let pattern = Self.patterns[character] ?? Self.patterns["0"]!
    return VStack(spacing: 2) {
      ForEach(Array(pattern.enumerated()), id: \.offset) { _, row in
        HStack(spacing: 2) {
          ForEach(Array(row.enumerated()), id: \.offset) { _, dot in
            Circle()
              .fill(dot == "1" ? accent : muted)
              .frame(width: size, height: size)
              .opacity(dot == "1" ? 1 : 0.3)
          }
        }
      }
    }
  }
}

struct NativeMorseLine: View {
  let value: String
  let palette: NativePalette

  var body: some View {
    HStack(spacing: 3) {
      ForEach(Array(value.replacingOccurrences(of: " ", with: "").enumerated()), id: \.offset) { index, symbol in
        if symbol == "-" {
          RoundedRectangle(cornerRadius: 2)
            .fill(index % 3 == 0 ? palette.accent : palette.foreground)
            .frame(width: 14, height: 4)
        } else {
          Circle()
            .fill(index % 3 == 0 ? palette.accent : palette.foreground)
            .frame(width: 4, height: 4)
        }
      }
    }
  }
}

struct NativeLabelDot: View {
  let color: Color
  let label: String
  let palette: NativePalette

  var body: some View {
    HStack(spacing: 6) {
      Circle().fill(color).frame(width: 5, height: 5)
      Text(label)
        .font(.system(size: 9, weight: .semibold))
        .foregroundStyle(palette.secondary)
    }
  }
}

struct NativeProgressBar: View {
  let progress: Double
  let palette: NativePalette

  var body: some View {
    ZStack(alignment: .leading) {
      RoundedRectangle(cornerRadius: 4).fill(palette.muted)
      RoundedRectangle(cornerRadius: 4).fill(palette.accent)
        .frame(width: max(4, 180 * min(1, max(0, progress))), alignment: .leading)
    }
    .frame(width: 180, height: 8)
  }
}

struct NativeProgressDots: View {
  let total: Int
  let elapsed: Int
  let columns: Int
  let dotSize: CGFloat
  let palette: NativePalette

  var body: some View {
    let rows = (0..<max(1, (total + columns - 1) / columns)).map { row in
      (row * columns..<min(total, row * columns + columns)).map { $0 }
    }
    return VStack(spacing: 2) {
      ForEach(Array(rows.enumerated()), id: \.offset) { _, days in
        HStack(spacing: 2) {
          ForEach(days, id: \.self) { index in
            Circle()
              .fill(index < elapsed ? palette.accent : palette.muted)
              .frame(width: dotSize, height: dotSize)
              .opacity(index < elapsed ? 1 : 0.4)
          }
        }
      }
    }
  }
}

struct NativeCalendarCell: View {
  let day: NativeCalendarDay
  let palette: NativePalette
  let width: CGFloat
  let height: CGFloat

  var body: some View {
    ZStack {
      if day.today { Circle().fill(palette.accent) }
      if day.current {
        Text("\(day.day)")
          .font(.system(size: 9, weight: day.today ? .bold : .medium))
          .foregroundStyle(day.today ? palette.background : palette.foreground)
      } else {
        Text(" ")
      }
    }
    .frame(width: width, height: height)
  }
}

struct NativeSunRow: View {
  let label: String
  let value: String
  let palette: NativePalette

  var body: some View {
    HStack {
      Text(label)
        .font(.system(size: 10, weight: .bold))
        .foregroundStyle(palette.accent)
      Spacer()
      Text(value)
        .font(.system(size: 18, weight: .semibold))
        .foregroundStyle(palette.foreground)
    }
  }
}

func nativeHour24(_ date: Date) -> String {
  String(format: "%02d", Calendar.current.component(.hour, from: date))
}

func nativeHour(_ date: Date) -> String {
  let hour = Calendar.current.component(.hour, from: date) % 12
  return String(format: "%02d", hour == 0 ? 12 : hour)
}

func nativeMinutes(_ date: Date) -> String {
  String(format: "%02d", Calendar.current.component(.minute, from: date))
}

func nativePeriod(_ date: Date) -> String {
  Calendar.current.component(.hour, from: date) >= 12 ? "pm" : "am"
}

func nativeWeekday(_ date: Date) -> String {
  NativeFormatters.weekdayLong.string(from: date).uppercased()
}

func nativeDateLabel(_ date: Date) -> String {
  "\(NativeFormatters.weekdayShort.string(from: date).uppercased()) \(nativeDay(date)).\(nativeMonth(date))"
}

func nativeMonthLabel(_ date: Date) -> String {
  NativeFormatters.monthLong.string(from: date).uppercased()
}

func nativeDay(_ date: Date) -> Int {
  Calendar.current.component(.day, from: date)
}

func nativeMonth(_ date: Date) -> Int {
  Calendar.current.component(.month, from: date)
}

func nativeYear(_ date: Date) -> String {
  String(Calendar.current.component(.year, from: date))
}

func nativeYearProgressValues(_ date: Date) -> (percent: Int, elapsed: Int, total: Int) {
  let calendar = Calendar.current
  let year = calendar.component(.year, from: date)
  let start = calendar.date(from: DateComponents(year: year, month: 1, day: 1))!
  let next = calendar.date(from: DateComponents(year: year + 1, month: 1, day: 1))!
  let total = calendar.dateComponents([.day], from: start, to: next).day ?? 365
  let elapsed = min(total, calendar.dateComponents([.day], from: start, to: date).day! + 1)
  return (Int((Double(elapsed) / Double(total) * 100).rounded()), elapsed, total)
}

func nativeMonthProgressValues(_ date: Date) -> (percent: Int, elapsed: Int, total: Int) {
  let calendar = Calendar.current
  let range = calendar.range(of: .day, in: .month, for: date)!
  let total = range.count
  let elapsed = nativeDay(date)
  return (Int((Double(elapsed) / Double(total) * 100).rounded()), elapsed, total)
}

func nativeDayloaderValues(_ date: Date, start: Int, end: Int) -> (percent: Int, fraction: Double, elapsed: Int, duration: Int, startLabel: String, endLabel: String) {
  let calendar = Calendar.current
  let current = calendar.component(.hour, from: date) * 60 + calendar.component(.minute, from: date)
  let duration = max(1, (end - start) * 60)
  let elapsed = min(duration, max(0, current - start * 60))
  let fraction = Double(elapsed) / Double(duration)
  return (Int((fraction * 100).rounded()), fraction, elapsed, duration,
          String(format: "%02d:00", start), String(format: "%02d:00", end))
}

func nativeCalendarDays(_ date: Date, count: Int) -> [NativeCalendarDay] {
  let calendar = Calendar.current
  let reference = count == 42
    ? calendar.date(from: calendar.dateComponents([.year, .month], from: date))!
    : date
  let daysFromSunday = calendar.component(.weekday, from: reference) - 1
  let startOfWeek = calendar.date(byAdding: .day, value: -daysFromSunday, to: reference)!
  return (0..<count).map { index in
    let day = calendar.date(byAdding: .day, value: index, to: startOfWeek)!
    return NativeCalendarDay(
      day: nativeDay(day),
      current: calendar.isDate(day, equalTo: date, toGranularity: .month),
      today: calendar.isDateInToday(day))
  }
}

func nativeWeekDays(_ date: Date) -> [(offset: Int, weekday: String, day: Int, today: Bool)] {
  let calendar = Calendar.current
  let weekday = (calendar.component(.weekday, from: date) + 5) % 7
  let start = calendar.date(byAdding: .day, value: -weekday, to: date)!
  return (0..<7).map { index in
    let day = calendar.date(byAdding: .day, value: index, to: start)!
    return (index, NativeFormatters.weekdayShort.string(from: day).uppercased(), nativeDay(day), calendar.isDateInToday(day))
  }
}

func nativeMorse(_ value: Int) -> String {
  let patterns = ["-----", ".----", "..---", "...--", "....-", ".....", "-....", "--...", "---..", "----."]
  return String(value).compactMap { character -> String? in
    guard let index = Int(String(character)), patterns.indices.contains(index) else { return nil }
    return patterns[index]
  }.joined(separator: " ")
}

func nativeISODate(_ value: String) -> Date? {
  NativeFormatters.iso.date(from: value) ?? NativeFormatters.localISO.date(from: value)
}

func nativeShortTime(_ iso: String) -> String {
  guard let date = nativeISODate(iso) else { return "--:--" }
  return NativeFormatters.timeShort.string(from: date).uppercased()
}

func nativeGoldenHour(_ iso: String, offset: TimeInterval) -> String {
  guard let date = nativeISODate(iso) else { return "--:--" }
  return NativeFormatters.timeShort.string(from: date.addingTimeInterval(offset)).uppercased()
}

func nativeWeekdayFromISO(_ iso: String) -> String {
  let parts = iso.split(separator: "-").compactMap { Int($0) }
  guard parts.count == 3,
        let date = Calendar.current.date(from: DateComponents(year: parts[0], month: parts[1], day: parts[2])) else {
    return "---"
  }
  return NativeFormatters.weekdayShort.string(from: date).uppercased()
}

func nativeConditionIcon(_ code: Int) -> String {
  switch code {
  case 0, 1: return "sun.max.fill"
  case 2: return "cloud.fill"
  case 3, 45, 48: return "cloud.fog.fill"
  case 51, 53, 55, 56, 57: return "cloud.drizzle.fill"
  case 61, 63, 65, 80, 81, 82: return "cloud.rain.fill"
  case 66, 67: return "cloud.sleet.fill"
  case 71, 73, 75, 77, 85, 86: return "cloud.snow.fill"
  case 95, 96, 99: return "cloud.bolt.rain.fill"
  default: return "questionmark"
  }
}
