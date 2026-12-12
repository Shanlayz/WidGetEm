const { withXcodeProject } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');

const conformance = `
extension ExpoSwiftUI.ChildIdentity: @retroactive Encodable {
  public func encode(to encoder: Encoder) throws {
    var container = encoder.singleValueContainer()
    switch self {
    case .object(let identifier):
      try container.encode(String(describing: identifier))
    case .string(let identifier):
      try container.encode(identifier)
    }
  }
}
`;

module.exports = function withWidgetIdentityFix(config) {
  return withXcodeProject(config, async (config) => {
    const indexPath = path.join(
      config.modRequest.platformProjectRoot,
      'ExpoWidgetsTarget',
      'index.swift',
    );
    let source = await fs.promises.readFile(indexPath, 'utf8');
    if (!source.includes('extension ExpoSwiftUI.ChildIdentity:')) {
      source = source.replace(
        'internal import ExpoWidgets',
        'internal import ExpoWidgets\ninternal import ExpoModulesCore',
      );
      source = `${source.trimEnd()}\n${conformance}`;
      await fs.promises.writeFile(indexPath, source);
    }
    return config;
  });
};
