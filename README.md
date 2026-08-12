# Acasă — native app (Expo / React Native)

This is a real React Native app, built with Expo. It compiles to an actual installable
Android app (and iOS, though that's not the priority right now) — not a webpage.

## Run it (you have everything you need already)

1. Install [Node.js](https://nodejs.org) if you don't have it (LTS version).
2. Open a terminal in this folder and run:
   ```
   npm install
   ```
   This downloads the dependencies — takes a minute or two, only needed once.
3. Start the dev server:
   ```
   npx expo start
   ```
4. You now have three ways to see it running, all free:
   - **Android Studio emulator**: with an emulator already running (or `Tools → Device Manager` to start one), press **`a`** in the terminal where `expo start` is running. It builds and launches automatically.
   - **Your own Android phone**: install the free **Expo Go** app from the Play Store, then scan the QR code the terminal prints. Fastest option, no build step.
   - **Web preview**: press **`w`** in the terminal to open it in a browser tab, useful for quick UI checks.

## Connecting the real database (do this once)

Helper applications and check-in requests now save to a real database (Firebase
Firestore) instead of disappearing when the app closes. To turn that on:

1. Go to https://console.firebase.google.com → **Add project** → name it anything
   (e.g. `acasa`) → free tier, no card required.
2. Inside the project, click the **`</>`** (web app) icon → register an app → it
   shows you a `firebaseConfig` object with real values.
3. Open `firebaseConfig.js` in this project and replace every `REPLACE_ME` with
   the matching value it gave you.
4. In the left sidebar: **Build → Firestore Database → Create database** → start
   in **test mode** (fine for now, tighten later) → pick any region.
5. Restart `npx expo start` so it picks up the new file.

That's it — submit a real helper application from the app, then check
**Firestore Database** in the console and you'll see the document appear.
To actually mark someone verified after you've vetted them for real, open their
document there and change `status` from `"pending"` to `"verified"` by hand —
no code needed for that part yet.

## What's actually here

- `App.js` — every screen and the request flow (this is the real logic, not a mockup)
- `theme.js` — the colors and fonts, in one place, so the whole look can be restyled by editing a handful of values
- `icons.js` — the small icon set, as code (not image files), so they stay crisp at any size
- `assets/` — app icon and splash screen, generated from the Acasă logo

## Publishing it for real, later

When there's something worth shipping publicly:
```
npx eas-cli build --platform android
```
`eas build` (Expo's cloud build service, also free to start) produces the actual `.apk`/`.aab`
file Google Play needs — still no Mac required, and this is also how you'd eventually build
for iOS without owning one. That step is for later, once the first few families and helpers
have actually tried this and it's worth the $25 Play Console fee.

## If something doesn't run

The most common snag is an Android SDK / emulator path issue in Android Studio itself, not this
code — if `npx expo start` runs but pressing `a` fails, check `Android Studio → Settings →
Languages & Frameworks → Android SDK` and make sure `ANDROID_HOME` is set on your machine.
