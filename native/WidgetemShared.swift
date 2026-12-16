import Foundation
import SwiftUI
import WidgetKit

struct NativePalette {
  let accent: Color
  let background: Color
  let foreground: Color
  let muted: Color
  let secondary: Color

  static func theme(_ id: String) -> NativePalette {
    switch id {
    case "terminal":
      return NativePalette(
        accent: Color(hex: 0xA3E635), background: Color(hex: 0x090B10),
        foreground: Color(hex: 0xF4F4F5), muted: Color(hex: 0x27272A),
        secondary: Color(hex: 0xA1A1AA))
    case "paper":
      return NativePalette(
        accent: Color(hex: 0xDC2626), background: Color(hex: 0xF4F1EA),
        foreground: Color(hex: 0x1C1917), muted: Color(hex: 0xD6D3D1),
        secondary: Color(hex: 0x57534E))
    case "cobalt":
      return NativePalette(
        accent: Color(hex: 0x60A5FA), background: Color(hex: 0x0F172A),
        foreground: Color(hex: 0xEFF6FF), muted: Color(hex: 0x1E3A5F),
        secondary: Color(hex: 0x93C5FD))
    case "ember":
      return NativePalette(
        accent: Color(hex: 0xFB923C), background: Color(hex: 0x1C1310),
        foreground: Color(hex: 0xFFF7ED), muted: Color(hex: 0x4A2A1B),
        secondary: Color(hex: 0xFDBA74))
    case "mint":
      return NativePalette(
        accent: Color(hex: 0x34D399), background: Color(hex: 0x071A17),
        foreground: Color(hex: 0xECFDF5), muted: Color(hex: 0x123C34),
        secondary: Color(hex: 0x6EE7B7))
    default:
      return NativePalette(
        accent: Color(hex: 0xFF3B30), background: Color(hex: 0x000000),
        foreground: Color(hex: 0xF5F5F5), muted: Color(hex: 0x2C2C2E),
        secondary: Color(hex: 0xA1A1AA))
    }
  }
}

extension Color {
  init(hex: UInt64) {
    let red = Double((hex >> 16) & 0xFF) / 255
    let green = Double((hex >> 8) & 0xFF) / 255
    let blue = Double(hex & 0xFF) / 255
    self.init(red: red, green: green, blue: blue)
  }
}

struct NativeHourly: Codable {
  let time: String
  let temperature: Double
  let apparentTemperature: Double
  let precipitationProbability: Int
  let weatherCode: Int
}

struct NativeDaily: Codable {
  let date: String
  let high: Double
  let low: Double
  let weatherCode: Int
  let sunrise: String
  let sunset: String
}

struct NativeWeatherSnapshot: Codable {
  let locationName: String
  let latitude: Double
  let longitude: Double
  let temperature: Double
  let apparentTemperature: Double
  let weatherCode: Int
  let high: Double
  let low: Double
  let sunrise: String
  let sunset: String
  let hourly: [NativeHourly]
  let daily: [NativeDaily]
  let fetchedAt: String

  static let placeholder = NativeWeatherSnapshot(
    locationName: "Kuala Lumpur", latitude: 3.139, longitude: 101.6869,
    temperature: 28, apparentTemperature: 31, weatherCode: 2, high: 30, low: 24,
    sunrise: "2026-12-15T07:04", sunset: "2026-12-15T19:02", hourly: [], daily: [],
    fetchedAt: "2026-12-15T06:00:00Z")

  var conditionLabel: String {
    switch weatherCode {
    case 0: return "Clear sky"
    case 1: return "Mainly clear"
    case 2: return "Partly cloudy"
    case 3: return "Overcast"
    case 45, 48: return "Fog"
    case 51, 53, 55: return "Drizzle"
    case 56, 57: return "Freezing drizzle"
    case 61, 63, 65: return "Rain"
    case 66, 67: return "Freezing rain"
    case 71, 73, 75, 77: return "Snow"
    case 80, 81, 82: return "Rain showers"
    case 85, 86: return "Snow showers"
    case 95: return "Thunderstorm"
    case 96, 99: return "Thunderstorm with hail"
    default: return "Unknown"
    }
  }

  var conditionIcon: String {
    switch weatherCode {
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
}

enum WidgetemShared {
  static let groupIdentifier = "group.com.mikhhakimisteam.widgetem.VH2NSXU4HM"
  static let defaults = UserDefaults(suiteName: groupIdentifier)

  static func set(_ value: Any, forKey key: String) {
    defaults?.set(value, forKey: key)
    defaults?.synchronize()
  }

  static func value(forKey key: String) -> Any? {
    defaults?.object(forKey: key)
  }

  static func currentTheme() -> String {
    value(forKey: "theme") as? String ?? "void"
  }

  static func weather() -> NativeWeatherSnapshot {
    guard let json = value(forKey: "weather") as? String,
          let data = json.data(using: .utf8),
          let snapshot = try? JSONDecoder().decode(NativeWeatherSnapshot.self, from: data) else {
      return .placeholder
    }
    return snapshot
  }

  static func reloadAllWidgets() {
    WidgetCenter.shared.reloadAllTimelines()
  }
}

enum NativeFormatters {
  static let weekdayLong: DateFormatter = {
    let formatter = DateFormatter()
    formatter.dateFormat = "EEEE"
    return formatter
  }()

  static let weekdayShort: DateFormatter = {
    let formatter = DateFormatter()
    formatter.dateFormat = "EEE"
    return formatter
  }()

  static let monthLong: DateFormatter = {
    let formatter = DateFormatter()
    formatter.dateFormat = "MMMM yyyy"
    return formatter
  }()

  static let timeShort: DateFormatter = {
    let formatter = DateFormatter()
    formatter.dateFormat = "h:mm a"
    return formatter
  }()

  static let iso: ISO8601DateFormatter = {
    let formatter = ISO8601DateFormatter()
    formatter.formatOptions = [.withFullDate, .withTime, .withTimeZone]
    return formatter
  }()

  static let localISO: DateFormatter = {
    let formatter = DateFormatter()
    formatter.dateFormat = "yyyy-MM-dd'T'HH:mm"
    formatter.locale = Locale(identifier: "en_US_POSIX")
    return formatter
  }()
}

struct NativeCalendarDay {
  let day: Int
  let current: Bool
  let today: Bool
}
