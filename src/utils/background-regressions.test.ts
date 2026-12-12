/// <reference types="node" />

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const maintenancePath = new URL('../services/widget-maintenance.ios.ts', import.meta.url);

test('widget maintenance is defined globally and requests periodic iOS background processing', () => {
  assert.equal(existsSync(maintenancePath), true, 'widget-maintenance.ios.ts is missing');
  const source = readFileSync(maintenancePath, 'utf8');
  assert.match(source, /TaskManager\.defineTask\(/);
  assert.match(source, /registerTaskAsync\(/);
  assert.match(source, /minimumInterval:\s*15/);
  assert.match(source, /syncWidgets\(/);
  assert.match(source, /syncWeatherWidgets\(/);
  assert.match(source, /widgetem\.maintenance\.last-run\.v1/);
});

test('weather is cached so background maintenance can restore and refresh it', () => {
  const weatherCache = readFileSync(new URL('../services/weather-cache.ts', import.meta.url), 'utf8');
  assert.match(weatherCache, /AsyncStorage\.setItem/);
  assert.match(weatherCache, /widgetem\.weather\.v1/);
});

test('background processing is included in the native configuration', () => {
  const config = JSON.parse(readFileSync(new URL('../../app.json', import.meta.url), 'utf8'));
  const plugins = JSON.stringify(config.expo.plugins);
  assert.match(plugins, /expo-background-task/);
});
