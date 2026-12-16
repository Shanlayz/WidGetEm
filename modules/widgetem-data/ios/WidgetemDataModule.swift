import ExpoModulesCore
import WidgetKit

public final class WidgetemDataModule: Module {
  public func definition() -> ModuleDefinition {
    Name("WidgetemData")

    Function("setTheme") { (theme: String) in
      Self.set(theme, forKey: "theme")
    }

    Function("setWeatherJson") { (json: String) in
      Self.set(json, forKey: "weather")
    }

    Function("getValue") { (key: String) -> Any? in
      UserDefaults(suiteName: Self.groupIdentifier)?.object(forKey: key)
    }

    Function("reloadAllWidgets") {
      WidgetCenter.shared.reloadAllTimelines()
    }
  }

  private static let groupIdentifier = "group.com.mikhhakimisteam.widgetem.VH2NSXU4HM"

  private static func set(_ value: String, forKey key: String) {
    let defaults = UserDefaults(suiteName: groupIdentifier)
    defaults?.set(value, forKey: key)
    defaults?.synchronize()
  }
}
