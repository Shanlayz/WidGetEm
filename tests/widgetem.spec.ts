import { expect, test } from '@playwright/test';

import { WEATHER_RESPONSE } from './weather-fixture';

test.beforeEach(async ({ page }) => {
  await page.route('**/v1/forecast**', async (route) => {
    await route.fulfill({ json: WEATHER_RESPONSE });
  });
});

const themes = [
  { id: 'void', name: 'Void', color: 'rgb(255, 59, 48)' },
  { id: 'terminal', name: 'Terminal', color: 'rgb(163, 230, 53)' },
  { id: 'paper', name: 'Paper', color: 'rgb(220, 38, 38)' },
  { id: 'cobalt', name: 'Cobalt', color: 'rgb(96, 165, 250)' },
  { id: 'ember', name: 'Ember', color: 'rgb(251, 146, 60)' },
  { id: 'mint', name: 'Mint', color: 'rgb(52, 211, 153)' },
];

test('gallery renders every widget, switches themes, persists, and reports preview sync', async ({
  page,
}, testInfo) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      runtimeErrors.push(message.text());
    }
  });

  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page.getByText('Small widgets.')).toBeVisible();
  await expect(page.getByText('Dot Clock', { exact: true })).toBeVisible();
  await expect(page.getByText('Year Progress', { exact: true })).toBeVisible();
  await expect(page.getByText('Retro Calendar', { exact: true })).toBeVisible();
  await expect(page.getByText('Morse Clock', { exact: true })).toBeVisible();
  await expect(page.getByText('Minimal Date Time', { exact: true })).toBeVisible();
  await expect(page.getByText('Dayloader', { exact: true })).toBeVisible();
  await expect(page.getByText('Month Progress', { exact: true })).toBeVisible();
  await expect(page.getByText('Minimal Calendar', { exact: true })).toBeVisible();
  await expect(page.getByText('Modern Weather Calendar', { exact: true })).toBeVisible();
  await expect(page.getByText('Lock Screen Clock', { exact: true })).toBeVisible();
  await expect(page.getByText('Lock Screen Year Progress', { exact: true })).toBeVisible();
  await expect(page.getByText('Lock Screen Calendar', { exact: true })).toBeVisible();

  for (const theme of themes) {
    const button = page.getByRole('button', {
      name: `Use ${theme.name} theme`,
      exact: true,
    });
    await button.click();
    await expect(button).toHaveCSS('background-color', theme.color);
    await expect(page.getByRole('button', { name: 'Sync widgets', exact: true })).toHaveCSS(
      'background-color',
      theme.color,
    );
    await page.screenshot({
      path: testInfo.outputPath(`gallery-${theme.id}.png`),
      fullPage: true,
    });
    await page.getByText('Retro Calendar', { exact: true }).scrollIntoViewIfNeeded();
    await page.screenshot({
      path: testInfo.outputPath(`gallery-${theme.id}-bottom.png`),
      fullPage: false,
    });
    await page.getByText('Dot Clock', { exact: true }).scrollIntoViewIfNeeded();
  }

  await page.reload({ waitUntil: 'networkidle' });
  await expect(
    page.getByRole('button', { name: 'Use Mint theme', exact: true }),
  ).toHaveCSS('background-color', 'rgb(52, 211, 153)');

  await page.getByRole('button', { name: 'Sync widgets', exact: true }).click();
  await expect(
    page.getByText('Live previews are ready. Native sync requires an iOS build.'),
  ).toBeVisible();
  expect(runtimeErrors).toEqual([]);
});

test('guide renders its setup and free information', async ({ page }, testInfo) => {
  await page.goto('/explore', { waitUntil: 'networkidle' });

  await expect(page.getByText('Put calm on your screen.')).toBeVisible();
  await expect(page.getByText('Add a widget on iPhone')).toBeVisible();
  await expect(page.getByText('Free means free')).toBeVisible();
  await expect(page.getByText('Background updates', { exact: true })).toBeVisible();

  await page.screenshot({
    path: testInfo.outputPath('guide.png'),
    fullPage: true,
  });
  await page.getByText('Free means free').scrollIntoViewIfNeeded();
  await page.screenshot({
    path: testInfo.outputPath('guide-free.png'),
    fullPage: false,
  });
});

test('weather screen renders current, hourly, weekly, and sun-time forecasts', async ({
  page,
}, testInfo) => {
  await page.goto('/weather', { waitUntil: 'networkidle' });

  await expect(page.getByText('Weather, without the noise.')).toBeVisible();
  await expect(page.getByText('Weather', { exact: true })).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );

  await expect(page.getByText('28°', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Partly cloudy', { exact: true })).toBeVisible();
  await expect(page.getByText(/NEXT HOURS/)).toBeVisible();
  await expect(page.getByText(/THIS WEEK/)).toBeVisible();
  await expect(page.getByText(/SUN TIMES/)).toBeVisible();
  await expect(page.getByText(/GOLDEN 8:04 AM · 6:02 PM/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Refresh weather', exact: true })).toHaveCSS(
    'background-color',
    'rgb(255, 59, 48)',
  );

  await page.screenshot({
    path: testInfo.outputPath('weather.png'),
    fullPage: true,
  });
});

test('mobile-sized gallery stays usable', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page.getByText('Small widgets.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Use Terminal theme', exact: true })).toBeVisible();
  await expect(page.getByText('Retro Calendar', { exact: true })).toBeVisible();

  await page.screenshot({
    path: testInfo.outputPath('gallery-mobile.png'),
    fullPage: true,
  });
  await page.getByText('Retro Calendar', { exact: true }).scrollIntoViewIfNeeded();
  await page.screenshot({
    path: testInfo.outputPath('gallery-mobile-bottom.png'),
    fullPage: false,
  });
});
