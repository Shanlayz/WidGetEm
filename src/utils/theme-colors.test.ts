/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';

import { getButtonTextColor } from '@/utils/theme-colors';
import { getWidgetTheme } from '@/utils/widget-data';

test('Void red buttons use white text and Terminal lime buttons use black text', () => {
  assert.equal(getButtonTextColor(getWidgetTheme('void')), '#FFFFFF');
  assert.equal(getButtonTextColor(getWidgetTheme('terminal')), '#000000');
});

test('Paper red buttons use white text', () => {
  assert.equal(getButtonTextColor(getWidgetTheme('paper')), '#FFFFFF');
});
