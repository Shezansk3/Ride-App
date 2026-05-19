# RideFlow Android And Play Store Readiness

This project now includes a Capacitor Android wrapper so the Vite app can be packaged inside a native Android application.

## What is ready

- Capacitor config for Android packaging
- Android native project scaffold in `android/`
- Separate Android app scaffolds in `android-rider/` and `android-driver/`
- Relative internal navigation that works from bundled mobile assets
- An in-app privacy policy screen
- Android sync scripts in `package.json`
- Mobile-safe Vite asset base configuration
- Android project currently targets SDK 36

## What still needs to happen before Play Store submission

- Install Android Studio on this machine
- Install a current Android SDK and build tools
- Use a current JDK supported by the Android Gradle Plugin in Android Studio
- Replace demo local storage with a production backend if you want real rider and driver operations
- Add a real privacy policy URL in Play Console
- Complete the Data safety form in Play Console
- Add app signing and release keystore management
- Test on physical Android devices
- Prepare Play listing assets, screenshots, feature graphic, and support contact

## Current Play policy checkpoints

As of April 5, 2026:

- New apps and updates on Google Play must target Android 15 (API level 35) or higher.
- New personal Play developer accounts created after November 13, 2023 must complete a closed test with at least 12 opted-in testers for 14 continuous days before production access.
- Google Play requires a privacy policy in the Play Console and a privacy policy link or text inside the app.
- New apps on Google Play are published as Android App Bundles (`.aab`), not raw APKs.

This project now aligns with part of that path by:

- targeting SDK 36 in the Android project
- including an in-app privacy policy screen
- generating Android projects that can be opened in Android Studio
- splitting rider and driver into separate app IDs: `com.rideflow.rider` and `com.rideflow.driver`

This project does not yet satisfy the policy requirements that depend on your Play Console account, public privacy-policy hosting, store listing disclosures, or closed testing history.

## Architecture note

The rider and driver packages are now separate Android apps, but the app logic is still demo-grade and local-first. For real rider-to-driver matching across separate installed apps and separate devices, you still need a shared backend, authentication, and live APIs.

## Useful commands

```bash
npm install
npm run android:sync
npm run android:open
```

After Android Studio opens:

1. Let Gradle finish syncing.
2. Set the final application id, app name, version code, and version name.
3. Build an Android App Bundle from Android Studio for Play Store upload.

## Important note

The current RideFlow build is still a demo product. It uses on-device storage and simulated trip logic. A true production launch needs a backend, authentication, payments, maps, driver identity checks, legal policies, and operational monitoring.
