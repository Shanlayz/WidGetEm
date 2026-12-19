const { withFinalizedMod } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');
const xcode = require('xcode');

const widgetNames = [
  'DotClock',
  'YearProgress',
  'RetroCalendar',
  'MorseClock',
  'MinimalDateTime',
  'Dayloader',
  'MinimalCalendar',
  'MonthProgress',
  'CurrentWeather',
  'ModernWeatherCalendar',
  'HourlyForecast',
  'WeeklyWeather',
  'SunTimes',
  'LockWeather',
  'LockClock',
  'LockYearProgress',
  'LockCalendar',
];

const displayNames = {
  DotClock: ['Dot Clock', 'A quiet dot-matrix clock'],
  YearProgress: ['Year Progress', 'Every day of your year as a dot'],
  RetroCalendar: ['Retro Calendar', 'Your month with today in focus'],
  MorseClock: ['Morse Clock', 'Time in dots and dashes'],
  MinimalDateTime: ['Minimal Date Time', 'Time and date with one accent'],
  Dayloader: ['Dayloader', 'Your day filling up one hour at a time'],
  MinimalCalendar: ['Minimal Calendar', 'Two quiet weeks with today in focus'],
  MonthProgress: ['Month Progress', 'Every day of the current month as a dot'],
  CurrentWeather: ['Current Weather', 'Displays current weather conditions for your location'],
  ModernWeatherCalendar: ['Modern Weather Calendar', 'Current time, local weather, and this week'],
  HourlyForecast: ['Hourly Forecast', 'Current weather and next hours forecast'],
  WeeklyWeather: ['Weekly Weather', 'Current weather with a weekly forecast'],
  SunTimes: ['Sun Times', 'Sunrise and sunset times'],
  LockWeather: ['Lock Screen Weather', 'Current weather with temperature and conditions'],
  LockClock: ['Lock Screen Clock', 'Time and date on your Lock Screen'],
  LockYearProgress: ['Lock Screen Year Progress', 'Your year as a percentage on your Lock Screen'],
  LockCalendar: ['Lock Screen Calendar', 'Today and this month on your Lock Screen'],
};

function widgetSource(name) {
  const isLock = name.startsWith('Lock');
  const families = isLock
    ? '[.accessoryCircular, .accessoryRectangular, .accessoryInline]'
    : name === 'ModernWeatherCalendar'
      ? '[.systemMedium]'
      : '[.systemSmall, .systemMedium]';
  const dayloaderParameters = name === 'Dayloader'
    ? `
  @Parameter(title: "Start hour", default: 0)
  var startHour: Int
  @Parameter(title: "End hour", default: 24)
  var endHour: Int`
    : '';
  const dayloaderViewParameters = name === 'Dayloader'
    ? ', startHour: entry.configuration.startHour, endHour: entry.configuration.endHour'
    : '';
  const [displayName, description] = displayNames[name];

  return `import WidgetKit
import SwiftUI
import AppIntents

struct ${name}ConfigurationAppIntent: WidgetConfigurationIntent {
  static var title: LocalizedStringResource = "Widget theme Configuration"
  static var description: LocalizedStringResource = "Choose an appearance"

  @Parameter(title: "Theme", default: ${name}ThemeEnum.void)
  var theme: ${name}ThemeEnum${dayloaderParameters}

  func perform() async throws -> some IntentResult {
    return .result()
  }
}

enum ${name}ThemeEnum: String, CaseIterable, AppEnum {
  case void
  case terminal
  case paper
  case cobalt
  case ember
  case mint

  static var typeDisplayRepresentation = TypeDisplayRepresentation(name: "Theme")

  static var caseDisplayRepresentations: [${name}ThemeEnum: DisplayRepresentation] = [
    .void: DisplayRepresentation(title: "Void"),
    .terminal: DisplayRepresentation(title: "Terminal"),
    .paper: DisplayRepresentation(title: "Paper"),
    .cobalt: DisplayRepresentation(title: "Cobalt"),
    .ember: DisplayRepresentation(title: "Ember"),
    .mint: DisplayRepresentation(title: "Mint")
  ]
}

struct ${name}TimelineEntry: TimelineEntry {
  let date: Date
  let name: String
  let entryIndex: Int?
  let configuration: ${name}ConfigurationAppIntent
}

struct ${name}TimelineProvider: AppIntentTimelineProvider {
  func currentEntry(configuration: ${name}ConfigurationAppIntent) -> ${name}TimelineEntry {
    ${name}TimelineEntry(
      date: Date(),
      name: "${name}",
      entryIndex: nil,
      configuration: configuration
    )
  }

  func placeholder(in context: Context) -> ${name}TimelineEntry {
    currentEntry(configuration: ${name}ConfigurationAppIntent())
  }

  func snapshot(for configuration: ${name}ConfigurationAppIntent, in context: Context) async -> ${name}TimelineEntry {
    currentEntry(configuration: configuration)
  }

  func timeline(for configuration: ${name}ConfigurationAppIntent, in context: Context) async -> Timeline<${name}TimelineEntry> {
    let calendar = Calendar.current
    let now = Date()
    let start = calendar.date(bySetting: .second, value: 0, of: now) ?? now
    let entries = (0...1440).map { index in
      ${name}TimelineEntry(
        date: calendar.date(byAdding: .minute, value: index, to: start)!,
        name: "${name}",
        entryIndex: index,
        configuration: configuration
      )
    }
    return Timeline(entries: entries, policy: .atEnd)
  }
}

@available(iOS 17.0, *)
struct ${name}EntryView: View {
  var entry: ${name}TimelineProvider.Entry

  var body: some View {
    GeometryReader { geometry in
      NativeWidgetView(
        name: entry.name,
        date: entry.date,
        theme: entry.configuration.theme.rawValue,
        isMedium: geometry.size.width > 200${dayloaderViewParameters}
      )
    }
  }
}

@available(iOS 17.0, *)
struct ${name}: Widget {
  let name: String = "${name}"

  var body: some WidgetConfiguration {
    AppIntentConfiguration(kind: name, intent: ${name}ConfigurationAppIntent.self, provider: ${name}TimelineProvider()) { entry in
      ${name}EntryView(entry: entry)
    }
    .configurationDisplayName("${displayName}")
    .description("${description}")
    .supportedFamilies(${families})
  }
}
`;
}

module.exports = function withNativeWidgets(config) {
  return withFinalizedMod(config, ['ios', async (config) => {
    const projectRoot = config.modRequest.platformProjectRoot;
    const targetRoot = path.join(projectRoot, 'ExpoWidgetsTarget');
    const projectPath = path.join(
      projectRoot,
      `${config.modRequest.projectName}.xcodeproj`,
      'project.pbxproj',
    );
    const xcodeProject = xcode.project(projectPath);
    xcodeProject.parseSync();
    const extensionTargetUuid = xcodeProject.findTargetKey('ExpoWidgetsTarget');
    if (!extensionTargetUuid) {
      throw new Error('ExpoWidgetsTarget must exist before native widgets are configured.');
    }
    const mainGroup = xcodeProject.getFirstProject().firstProject.mainGroup;

    for (const name of widgetNames) {
      await fs.promises.writeFile(path.join(targetRoot, `${name}.swift`), widgetSource(name));
    }

    for (const filename of ['WidgetemShared.swift', 'NativeWidgetView.swift']) {
      const source = path.join(config.modRequest.projectRoot, 'native', filename);
      const destination = path.join(targetRoot, filename);
      await fs.promises.copyFile(source, destination);
      xcodeProject.addSourceFile(destination, { target: extensionTargetUuid }, mainGroup);
    }

    await fs.promises.writeFile(projectPath, xcodeProject.writeSync());
    return config;
  }]);
};
