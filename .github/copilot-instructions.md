## Repo overview

This is an Expo (managed) React Native app using the Expo Router and Tailwind (via NativeWind). Key folders and files:

- `app/` — file-based routes (Expo Router). Example: `app/index.tsx`, `app/_layout.tsx`.
- `assets/images/` — images used for icon, splash and web favicon. See `app.json` for exact paths.
- `app.json` — Expo configuration (icon, splash, plugins). Primary place to change splash image and appearance.
- `package.json` — scripts (start, android, ios, web, lint) and dependencies (expo, expo-router, expo-splash-screen).
- `global.css`, `tailwind.config.js` — global styles and Tailwind setup (NativeWind + Tailwind).

## Big-picture architecture (why/how)

- Expo managed app with file-based routing (Expo Router). The `app/` directory maps files to routes and screens; top-level `app/_layout.tsx` composes route stacks.
- Styling uses Tailwind via `global.css` and `nativewind`. Components usually use `className` on React Native primitives (see `app/index.tsx`).
- App shell and configuration live in `app.json`. Native integrations (icons, splash screen, adaptive icon) are declared there so builds and EAS/Expo CLI pick them up.

## Where to change the splash screen image (direct answer)

Edit `app.json` under the `expo.plugins` entry for `expo-splash-screen`. Example excerpt from this project:

```
"plugins": [
  "expo-router",
  ["expo-splash-screen", {
    "image": "./assets/images/splash-icon.png",
    "imageWidth": 200,
    "resizeMode": "contain",
    "backgroundColor": "#ffffff",
    "dark": { "backgroundColor": "#000000" }
  }]
]
```

Action steps:
- Place your splash image in `assets/images/` (e.g. `assets/images/my-splash.png`).
- Update the `image` path in `app.json` to point to it (relative to the project root). Optionally adjust `imageWidth` and `resizeMode` (`contain` or `cover`).
- Rebuild or restart the app (see next section) so the native splash picks up the new asset.

Notes:
- Use a high-resolution PNG for best results. For iOS and Android native builds, Expo packages the file from the path in `app.json`.
- For simple Expo development with Expo Go, changing `app.json` and restarting Metro is sufficient to see changes.

## Developer workflows & commands

- Install dependencies: `npm install` (project root: `my-app/`).
- Start Metro/Expo DevTools: `npm start` or `npx expo start`.
- Run on Android emulator/device: `npm run android`.
- Run on iOS simulator: `npm run ios`.
- Run in web: `npm run web`.

If you make a splash change that must be reflected in a native build, run a rebuild (EAS or `expo prebuild` + native build):

- Quick dev: restart Metro after `app.json` change: stop `npm start` and run `npm start` again. For device testing via Expo Go this often suffices.
- Native rebuild: use EAS Build or `expo prebuild` + Xcode/Android Studio. This repo is configured as an Expo managed app; use EAS for production builds.

## Project-specific conventions and patterns

- File-based routing: new screens go under `app/`. Use `app/_layout.tsx` to wrap route stacks. Example: `app/index.tsx` exports a React component for the root route.
- Styling: prefer Tailwind class names on RN primitives (e.g., `<View className="flex-1 justify-center items-center">`). See `global.css` for base Tailwind imports.
- Assets: image files referenced in `app.json` must live in `assets/images/` and be referenced with a relative path from project root (e.g., `./assets/images/icon.png`).
- Icons & adaptive icon: Android adaptive icon components are configured in `app.json` under `android.adaptiveIcon` (foreground/background images).

## Integration points & dependencies

- `expo-router` — file-based routing. Keep routes inside `app/`.
- `expo-splash-screen` — controlled via `app.json` plugin settings. The runtime API is available but this project uses static plugin config for the native splash.
- `nativewind` and `tailwindcss` — used for styling. See `tailwind.config.js` and `global.css`.

## Examples to copy-paste

- Change splash to `assets/images/my-splash.png`:

1. Add `assets/images/my-splash.png`.
2. Replace the plugin block in `app.json` with:

```
["expo-splash-screen", {"image":"./assets/images/my-splash.png","imageWidth":400,"resizeMode":"cover","backgroundColor":"#ffffff"}]
```

- Reference a tailwind-styled screen (example taken from `app/index.tsx`):

```
import { View, Text } from 'react-native'
import '../global.css'

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl text-blue-500 font-bold">Ukeme Ikot Welcomes You</Text>
    </View>
  )
}
```

## What an AI agent should do when editing splash or assets

- Validate the file exists under `assets/images/` and the path in `app.json` is correct and relative.
- Keep `imageWidth` consistent with the asset pixel dimensions when possible.
- If changing colors, maintain both `backgroundColor` and the `dark` variant if present.
- After editing `app.json`, instruct the developer to restart Metro and, for native builds, rebuild with EAS or run `expo prebuild` + platform-specific tooling.

## Files to check when debugging visual/asset issues

- `app.json` (splash, icon, adaptive icon)
- `assets/images/*` (ensure required files exist)
- `package.json` (scripts) and `README.md` (local dev steps)
- `global.css`, `tailwind.config.js` (styling issues)

## Quick feedback request

I updated or created this `.github/copilot-instructions.md` with actions and examples specific to this repo. Please review the splash instructions and tell me if you want guidance for producing optimized image sizes for iOS/Android (I can add recommended resolutions and a small script to generate them).
