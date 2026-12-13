const { withXcodeProject } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');

const clockWidgets = [
  'DotClock',
  'MorseClock',
  'MinimalDateTime',
  'Dayloader',
  'LockClock',
  'ModernWeatherCalendar',
];

module.exports = function withWidgetTimelinePolicy(config) {
  return withXcodeProject(config, async (config) => {
    for (const name of clockWidgets) {
      const filePath = path.join(
        config.modRequest.platformProjectRoot,
        'ExpoWidgetsTarget',
        `${name}.swift`,
      );
      let source = await fs.promises.readFile(filePath, 'utf8');
      source = source.replace(
        'policy: .atEnd',
        'policy: .after(Date().addingTimeInterval(60))',
      );
      await fs.promises.writeFile(filePath, source);
    }
    return config;
  });
};
