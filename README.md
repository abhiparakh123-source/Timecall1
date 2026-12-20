# TimeCall

TimeCall is being packaged as an Android app with Capacitor.

## Required web app file

The Android build expects the complete website at `www/index.html`.
The repository must contain that file before the APK workflow can succeed.

## Build an Android debug APK

The GitHub Actions workflow is at `.github/workflows/android-apk.yml`.

1. Add the complete TimeCall website as `www/index.html`.
2. Open the repository's **Actions** tab.
3. Select **Build TimeCall Android APK**.
4. Choose **Run workflow**.
5. When the run succeeds, open it and download the `TimeCall-debug-apk` artifact ZIP.
6. Extract `app-debug.apk` from that ZIP and install it on an Android device.

This creates a debug APK for testing, not a Play Store release. A signed release build requires a signing key and secure signing configuration.

## Important notes

- WebRTC calls require a working signalling and relay configuration; test calls across different networks and devices.
- Browser screen sharing support on Android varies. Native Android screen capture requires additional MediaProjection integration.
- Configure app icons, privacy disclosures, permissions, and production relay services before public release.