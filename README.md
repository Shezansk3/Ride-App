# RideFlow React

RideFlow is now a multi-page Vite + React demo with separate rider, driver, and admin apps that stay in sync through shared browser storage. It is also configured with Capacitor so the same app can be packaged into an Android project for executable mobile builds.

## Requirements

- Node.js 20.19 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite, usually `http://localhost:5173`.

Important: do not open `index.html`, `rider.html`, `driver.html`, or `admin.html` directly from the filesystem. This is a Vite app, so the pages must be opened through the local dev server.

## Pages

- `http://localhost:5173/`: landing page
- `http://localhost:5173/rider.html`: rider app
- `http://localhost:5173/driver.html`: driver app
- `http://localhost:5173/admin.html`: admin control center

Open the rider, driver, and admin pages in separate tabs to test the full flow.

## Android executable setup

```bash
npm run android:doctor
npm run android:sync
npm run android:open
```

This will build the web assets, sync them into the native Android project, and open Android Studio.

If `npx cap open android` does not find Android Studio on Windows, use:

```bash
npm run android:studio
```

## Separate rider and driver Play Store apps

The repo now supports two native Android app variants with different app IDs:

- Rider app: `com.rideflow.rider`
- Driver app: `com.rideflow.driver`

Use these commands:

```bash
npm run rider:android:add
npm run rider:android:sync
npm run rider:android:open
```

```bash
npm run driver:android:add
npm run driver:android:sync
npm run driver:android:open
```

These generate and maintain:

- `android-rider`
- `android-driver`

Important:

- These are separate packaged apps, but they are still demo clients today.
- A true production rider app and driver app must talk to a shared backend. Without that, two separate installed apps will not live-sync rides with each other.

Important:

- This machine still needs Android Studio, a current Android SDK, and a newer Android build JDK before it can generate a final Play Store bundle.
- The native project configuration is in `capacitor.config.json`.
- Internal release notes are in `PLAY_STORE_READINESS.md`.

## Run from VS Code

- Use `Terminal -> Run Task -> RideFlow: dev server`
- Or open `Run and Debug` and choose `RideFlow Landing`, `RideFlow Rider`, `RideFlow Driver`, or `RideFlow Admin`
- To open rider, driver, and admin together, choose `RideFlow Full Demo`
- VS Code config files are in `.vscode/launch.json` and `.vscode/tasks.json`

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

- `index.html`: landing page entry
- `rider.html`: rider app entry
- `driver.html`: driver app entry
- `admin.html`: admin control-center entry
- `src/main.jsx`: landing page bootstrap
- `src/rider-main.jsx`: rider app bootstrap
- `src/driver-main.jsx`: driver app bootstrap
- `src/admin-main.jsx`: admin bootstrap
- `src/App.jsx`: rider app
- `src/DriverApp.jsx`: driver app
- `src/AdminApp.jsx`: admin control center
- `src/PrivacyApp.jsx`: in-app privacy policy screen
- `src/components/`: shared rider and driver panels
- `src/lib/rideStore.js`: shared cross-tab store
- `src/lib/rideLogic.js`: pricing, routing, and ride helpers
- `capacitor.config.json`: native Android wrapper configuration
- `vite.rider.config.js`: rider-app Android web build
- `vite.driver.config.js`: driver-app Android web build
- `PLAY_STORE_READINESS.md`: release checklist and Android notes
- `styles.css`: shared app styling

## Features

- Separate rider and driver apps
- Admin supervision and override app
- Interactive rider booking flow with profile, payment, and schedule-later support
- Driver availability, request acceptance, pickup progression, and trip completion
- Manual trip supervision with force assignment, status override, and fare / ETA control
- Shared live ride state across tabs with local browser persistence
- Ride history for both rider and driver views
- In-app privacy policy page for release preparation
- Capacitor Android project support for executable builds
- Responsive desktop and mobile layout

## Note

This is now an Android-ready demo foundation, not a finished production ride-hailing business. A real Play Store launch still needs backend services, authentication, maps, payments, legal documents, testing, and store compliance work.
