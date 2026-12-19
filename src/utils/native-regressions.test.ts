/// <reference types="node" />

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const widgetUpdater = readFileSync(
  new URL('../services/widget-updater.ios.ts', import.meta.url),
  'utf8',
);
const weatherUpdater = readFileSync(
  new URL('../services/weather-updater.ios.ts', import.meta.url),
  'utf8',
);
const appTabs = readFileSync(new URL('../components/app-tabs.tsx', import.meta.url), 'utf8');
const homeScreen = readFileSync(new URL('../screens/home/index.tsx', import.meta.url), 'utf8');
const weatherProvider = readFileSync(new URL('../hooks/use-weather.tsx', import.meta.url), 'utf8');
const xcodeProject = readFileSync(
  new URL('../../ios/Widgetem.xcodeproj/project.pbxproj', import.meta.url),
  'utf8',
);

test('native widget sync checks the Expo module registry instead of legacy NativeModules', () => {
  for (const source of [widgetUpdater, weatherUpdater]) {
    assert.match(source, /requireOptionalNativeModule/);
    assert.doesNotMatch(source, /NativeModules\.ExpoWidgets/);
  }
});

test('native widget sync verifies shared data was persisted', () => {
  assert.match(widgetUpdater, /getValue\('theme'\)/);
  assert.match(weatherUpdater, /getValue\('weather'\)/);
});

test('native widget sync coalesces reloads into one WidgetKit refresh', () => {
  assert.match(widgetUpdater, /reloadAllWidgets\(\)/);
  assert.match(weatherUpdater, /reloadAllWidgets\(\)/);
  assert.doesNotMatch(widgetUpdater, /DotClock\.reload\(\)/);
  assert.doesNotMatch(weatherUpdater, /ModernWeatherCalendar\.reload\(\)/);
});

test('native clock providers contain minute entries for 24 hours without placeholders', () => {
  const dotClock = readFileSync(
    new URL('../../ios/ExpoWidgetsTarget/DotClock.swift', import.meta.url),
    'utf8',
  );
  assert.match(dotClock, /0\.\.\.1440/);
  assert.match(dotClock, /byAdding: \.minute, value: index/);
  assert.match(dotClock, /policy: \.atEnd/);
  assert.doesNotMatch(dotClock, /WidgetsLayoutRegistry\.initialProps/);
  assert.doesNotMatch(dotClock, /WidgetsDynamicView/);
});

test('all 17 widgets use native SwiftUI views instead of the JavaScript renderer', () => {
  const names = [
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
  const nativeView = readFileSync(
    new URL('../../ios/ExpoWidgetsTarget/NativeWidgetView.swift', import.meta.url),
    'utf8',
  );
  for (const name of names) {
    assert.match(nativeView, new RegExp(`case "${name}"`));
    const source = readFileSync(
      new URL(`../../ios/ExpoWidgetsTarget/${name}.swift`, import.meta.url),
      'utf8',
    );
    assert.doesNotMatch(source, /WidgetsDynamicView|evaluateLayout|WidgetsLayoutRegistry/);
  }
});

test('shared native views compile in the widget extension instead of the app target', () => {
  const sourceBlocks = [...xcodeProject.matchAll(/\/\* Sources \*\/ = \{[\s\S]*?\n\t\t\};/g)].map(
    ([block]) => block,
  );
  const extensionSources = sourceBlocks.find((block) => block.includes('index.swift in Sources'));
  const appSources = sourceBlocks.find((block) => block.includes('AppDelegate.swift in Sources'));
  assert.ok(extensionSources);
  assert.ok(appSources);
  assert.match(extensionSources, /WidgetemShared\.swift in Sources/);
  assert.match(extensionSources, /NativeWidgetView\.swift in Sources/);
  assert.doesNotMatch(appSources, /WidgetemShared|NativeWidgetView/);
});

test('native compact layouts avoid clipped content and locale-dependent calendars', () => {
  const nativeView = readFileSync(
    new URL('../../ios/ExpoWidgetsTarget/NativeWidgetView.swift', import.meta.url),
    'utf8',
  );
  assert.match(nativeView, /frame\(width: 26, height: 26\)/);
  assert.match(nativeView, /prefix\(isSmall \? 3 : 4\)/);
  assert.match(nativeView, /daysFromSunday/);
  assert.match(nativeView, /count == 42/);
  assert.match(nativeView, /HStack\(spacing: 12\) \{\s*NativeLabelDot\(color: Color\(hex: 0x3B82F6\)/);
});

test('home resynchronizes widgets when the app returns to the foreground', () => {
  assert.match(homeScreen, /AppState/);
  assert.match(homeScreen, /AppState\.addEventListener\('change'/);
});

test('initial weather loading does not block the app with a location prompt', () => {
  assert.match(weatherProvider, /void loadFallback\(\)/);
  assert.doesNotMatch(weatherProvider, /void refresh\(\)/);
});

test('Weather tab uses weather symbols instead of a template app logo', () => {
  assert.doesNotMatch(appTabs, /void-app-icon-final/);
  assert.match(appTabs, /default: 'cloud\.sun'/);
  assert.match(appTabs, /selected: 'cloud\.sun\.fill'/);
});
