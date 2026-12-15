import ExpoModulesCore

public final class WidgetemDataModule: Module {
  public func definition() -> ModuleDefinition {
    Name("WidgetemData")

    Function("setTheme") { (theme: String) in
      WidgetemShared.set(theme, forKey: "theme")
      WidgetemShared.reloadAllWidgets()
    }

    Function("setWeatherJson") { (json: String) in
      WidgetemShared.set(json, forKey: "weather")
      WidgetemShared.reloadAllWidgets()
    }

    Function("getValue") { (key: String) -> Any? in
      WidgetemShared.value(forKey: key)
    }

    Function("reloadAllWidgets") {
      WidgetemShared.reloadAllWidgets()
    }
  }
}
