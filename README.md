<div align="center">

<img src="assets/images/void-app-icon-final.png" alt="Widgetem app icon" width="80">

# WidGetEm

**17 iOS widgets** for the Home Screen and Lock Screen · TypeScript · Expo

[Run locally](#run-locally) · [Widget sources](src/widgets) · [Simulator checks](.github/workflows/ios-simulator.yml)

</div>

Widgetem brings clocks, calendars and weather forecasts to the iPhone. Try **Dayloader** to see how much of the day has passed, or **Sun Times** to check the next sunrise and sunset.

| Collection | Widgets |
| :--- | :--- |
| Clocks | Dot Clock, Morse Clock, Minimal Date Time |
| Calendars and progress | Retro Calendar, Minimal Calendar, Dayloader, Month Progress, Year Progress |
| Weather and daylight | Current Weather, Modern Weather Calendar, Hourly Forecast, Weekly Weather, Sun Times |
| Lock Screen | Weather, Clock, Year Progress, Calendar |

## Run locally

Use Node.js 22 and npm. For the iOS extension, use a Mac with Xcode and CocoaPods. The project uses Expo SDK 58 and includes native widget code, so use a development build to test the widgets.

```sh
npm ci
npm run ios
```

Open **Widgetem** once, then add a widget from the iOS widget gallery. For a browser preview of the app, run `npm run web`. The browser preview cannot install an iOS widget.

## Development

- [Widget definitions](app.json) specify sizes, names and appearance choices. The [iOS components](src/widgets) render each design.
- [Preview components](src/components/widget-previews) show the designs inside the app.
- [Weather services](src/services) request forecasts from [Open-Meteo](https://open-meteo.com/) and cache results for widgets.

After starting Expo once to generate local types, run `npm run lint` and `npx tsc --noEmit`. The [iOS simulator workflow](.github/workflows/ios-simulator.yml) checks native widget synchronization.

See [VoidForge](https://github.com/Shanlayz/VoidForge) for the SwiftUI and WidgetKit implementation of Dot Clock, Morse Clock and Modern Weather Calendar.
