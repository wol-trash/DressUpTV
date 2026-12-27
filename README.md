# DressUpTV Official (Anime Dress-Up House)

A lightweight dress-up game built for Android TV. Full D-pad control, no mouse or touchscreen required.

**[中文](README_CN.md)** · **[English](README.md)**

## Screenshot

![DressUpTV main screen](docs/screenshot.png)

Captured on a 1920×1080 Android TV (Android 9).

## Features

- Fixed 1920×1080 stage, proportionally scaled to any TV resolution
- 6 categories — hair / top / skirt / socks / shoes / accessories — 96 parts in total
- Accessories can be **stacked**: hats, cat ears and eye patches at the same time; press OK again to take one off
- Pseudo-3D motion: breathing, periodic blinking, gentle hair and skirt sway, plus layer parallax when focus moves (pure CSS transforms, no per-frame JS)
- 8 color presets + custom hex color per category (built-in on-screen keypad)
- Random outfit and reset outfit in one click
- English / Chinese UI (follows system language, switchable in Settings)
- Outfit and colors are saved automatically and restored on next launch
- Capacitor 6 + WebView, native remote-key bridge, back-key exit confirmation

## Controls

| Key | Action |
|---|---|
| D-pad (up / down / left / right) | Move focus |
| OK / Enter | Wear the selected part / apply color / confirm |
| Back | Close the current dialog layer by layer; on the main screen it opens the exit confirmation, whose default focus is on "Cancel" |

Settings entry: the gear button at the top-right corner. From the first row of the style grid, press ↑ or → on the right-most cell to jump to the gear.

## Download

Download the latest APK from GitHub Releases:
https://github.com/wol-trash/DressUpTV/releases/latest

v1.0.0 is the first public stable release. Earlier internal builds were never
published, so no v0.x downloads exist.
v1.1.0 adds stackable accessories and pseudo-3D motion, raising the part count to 96.

## Compatibility

| Item | Value |
|---|---|
| Minimum OS | Android 5.1 (API 22); verified on Android 9 (API 28) TV |
| ABI | armeabi-v7a (32-bit) |
| Resolution | 1920×1080 reference, proportional scaling |
| Input | TV remote D-pad / OK / Back |
| Mouse | Not required |
| Package | `com.mytv.dressup.official` |

## Install

### With an AI agent

Paste this prompt to an agent that has ADB access to the TV:

```
Install this APK to my TV via ADB:
1) adb connect <TV_IP>:5555
2) adb devices  (confirm the state is "device")
3) adb uninstall com.mytv.dressup.official   (only if the signature conflicts)
4) adb install -r -t <APK path>
5) adb shell am start -n com.mytv.dressup.official/.MainActivity
   then verify the process is alive with: adb shell ps -A | grep mytv.dressup

Show every command together with its raw output. Do not skip steps.
Safety rule: never run pm disable-user or pm uninstall against system packages.
```

### Manual commands

```powershell
adb connect <TV_IP>:5555
adb devices                                  # expect: <TV_IP>:5555   device

# Only if you get INSTALL_FAILED_UPDATE_INCOMPATIBLE (different signing key):
adb uninstall com.mytv.dressup.official

adb install -r -t DressUpTV_Official_v1.0.0_arm32.apk
adb shell am start -n com.mytv.dressup.official/.MainActivity
adb shell ps -A | grep mytv.dressup           # process should be listed
```

### Troubleshooting

| Error | Cause | Fix |
|---|---|---|
| `cannot connect ... (10060)` | TV wireless debugging is off | TV: Settings → Developer options → enable network debugging |
| `device is offline` | TV has not confirmed the authorization | Accept the "Allow USB debugging" dialog on the TV |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Signature mismatch with the installed copy | Uninstall the old package first, then install |
| `INSTALL_FAILED_NO_MATCHING_ABIS` | APK is not 32-bit | Use the arm32 APK from Releases |

## Build

Prerequisites:

- Node.js 18+ (built and tested with 20.18.1)
- JDK 17
- Android SDK Platform 34 and Build-Tools 34.0.0
- Gradle wrapper 8.2.1 (bundled in `android/`)

```powershell
npm ci                          # install Capacitor dependencies
npx cap sync android            # must be run at the project root
cd android
.\gradlew.bat assembleDebug     # output: app/build/outputs/apk/debug/app-debug.apk
```

`assembleDebug` produces a debug-signed APK (`CN=Android Debug`), which is fine for
local testing. The APK attached to a release is built from the same sources by the
project author and signed with a local certificate that is **not** distributed with
this repository. Updating an already installed copy therefore requires that same
certificate; with a different key you must uninstall the old package first.

## Known Issues

- Cold start has to initialize the WebView, so a short blank/loading moment can appear before the first frame. No formal benchmark has been done.
- Only an armeabi-v7a build is published. There is no separate 64-bit APK.
- Mouse and touch input are intentionally unsupported; the UI is D-pad only.

## Third-Party Assets

All character parts, icons and audio assets were created by the project author
and are covered by the same BSD 3-Clause license.

- Character parts: hand-written inline SVG in `www/script.js` (procedural, no image files)
- App icon, TV banner and splash screens: all derived from a screenshot of this app, produced by the project author
- Fonts: system fonts only (`Microsoft YaHei` / `PingFang SC` fallback), no bundled font files
- Audio: none
- The community QR code shown on the in-app About page is bundled locally at build time and is **not** distributed in this repository

## Feedback

https://github.com/wol-trash/DressUpTV/issues

## License

This project is licensed under the BSD 3-Clause License. See LICENSE for details.
BSD 3-Clause permits commercial use and redistribution, provided the copyright
notice and license text are retained.
