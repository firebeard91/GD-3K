# Grand Dominion: Seal & Sovereignty

Grand strategy in Late Han China, 190–280. Play one of fourteen warlords, from Dong Zhuo in the capital to Liu Bei with a single county. Win over the officers of the age, capture and recruit (or execute) your enemies' generals, protect or seize the emperor, and find the lost Imperial Seal. Every battle can be fought yourself in real time. The game follows the *Records of the Three Kingdoms*, so there are no duels.

It is one self-contained web page (`web/index.html`). The same page runs in a browser, as an installable web app (PWA) and inside a small native Android app.

## Play

- **In a browser:** open `web/index.html`, or the GitHub Pages site once the `pages` workflow has run (see below).
- **On Android:** download the APK from the latest workflow run or release, and install it. You may need to allow installs from your browser or file manager.

Campaigns save on the device at the end of every turn. Use a save code or the QR transfer in the game to move a campaign between devices.

## Repository layout

```
game/src/          the game, split into modules (head, geography, data, officers, battles, …)
game/build.sh      joins the modules into web/index.html
web/               what gets shipped: index.html, manifest, service worker, icons
app/               Android app (a WebView that serves web/ from the APK's assets)
.github/workflows/ build-apk.yml (APK/AAB) and pages.yml (web version)
```

Edit the modules in `game/src/`, then run `sh game/build.sh`. Both workflows also rebuild `web/index.html` from the modules before they build, so the modules are the source of truth.

## Building the Android app

### On GitHub (no setup needed)

1. Create a new repository and push this folder to its `main` branch.
2. The **Build Android APK** workflow runs on every push. It installs Gradle itself and uses the Android SDK already on GitHub’s runners, so nothing needs setting up. Open the run under *Actions* and download the `seal-and-sovereignty-debug-apk` artifact (a zip containing the APK).
3. To publish a release with the APK attached, tag a commit: `git tag v1.0.0 && git push --tags`.

Every run's version code is the run number, so each new APK installs over the previous one. The debug key in `app/debug.keystore` is committed on purpose: every build is signed with the same key, so updates install without uninstalling first. It is a throwaway key, not a secret.

### Signed release builds (for Google Play)

Create your own key once, and keep it safe; you cannot update a Play listing without it:

```
keytool -genkeypair -v -keystore release.keystore -alias sealsovereignty -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 release.keystore > release.keystore.b64
```

Then add four repository secrets (*Settings → Secrets and variables → Actions*):

| Secret | Value |
|---|---|
| `SS_KEYSTORE_BASE64` | the contents of `release.keystore.b64` |
| `SS_KEYSTORE_PASSWORD` | the keystore password |
| `SS_KEY_ALIAS` | `sealsovereignty` (or the alias you chose) |
| `SS_KEY_PASSWORD` | the key password |

With the secrets set, each run also produces a signed `.apk` and an `.aab` for the Play Console.

### In Android Studio

Open the folder as a project (JDK 17), let Gradle sync, and run the `app` configuration. Run `sh game/build.sh` first if you changed the modules.

**Requirements:** compileSdk and targetSdk 36 (Google Play requires API 36 for new apps and updates from 31 August 2026), minSdk 24, AGP 8.9.1, Gradle 8.11.1 (wrapper included) and JDK 17.

## The web version on GitHub Pages

In the repository, go to *Settings → Pages → Build and deployment* and set *Source* to **GitHub Actions**. The **Deploy web version** workflow then publishes `web/` on every push to `main`. Players can install it from the browser menu ("Install app" / "Add to Home screen"), and it keeps working offline.

When you release a new version, bump `VERSION` in `web/sw.js` so installed copies replace their cached files.

## Android app details

- `MainActivity` serves the game through `WebViewAssetLoader` at `https://appassets.androidplatform.net/assets/index.html`, so localStorage and IndexedDB (saves, map cache) work as on the web.
- It runs in landscape and fullscreen, keeps the screen on, and draws into the display cutout.
- **Back** calls the game's `window.ccBack()`: it closes a dialog, pauses a battle or steps back a screen. When there is nothing to go back to, the app asks before quitting. Back goes through `OnBackPressedDispatcher`, as Android 16's predictive back requires.
- The camera permission is used only by the QR save-code scanner.
- External links open in the browser.
- Fonts come from Google Fonts when online, with system fallbacks offline.
