# Mobile Service Deployment Guide

The `android` and `ios` folders have been successfully generated in your project root. You can now use Android Studio and Xcode to build the final mobile applications.

## Prerequisites
- **Android**: Download and install [Android Studio](https://developer.android.com/studio).
- **iOS**: Download and install [Xcode](https://developer.apple.com/xcode/) (Mac only).

## Android Deployment
1.  Open the `android` folder in Android Studio.
    ```bash
    npx cap open android
    ```
2.  Wait for Gradle sync to finish.
3.  Connect an Android device or create an Emulator.
4.  Click the **Run** button (green play icon) to deploy the app to your device/emulator.
5.  **Build APK/Bundle**: Go to `Build > Build Bundle(s) / APK(s) > Build APK(s)`.
6.  **Locate the APK**:
    *   After the build finishes, a pop-up will appear in the bottom right: "APK(s) generated successfully".
    *   Click **locate** in that pop-up to open the folder containing the `app-debug.apk`.
    *   Alternatively, navigate to: `android/app/build/outputs/apk/debug/app-debug.apk`.
    *   You can copy this file to your phone (via USB, Google Drive, etc.) to install it.

## iOS Deployment
1.  Open the `ios` folder in Xcode.
    ```bash
    npx cap open ios
    ```
2.  Select your App target and choose a Development Team in the **Signing & Capabilities** tab.
3.  Connect an iOS device or select a Simulator.
4.  Click the **Run** button (play icon) to build and run the app.
5.  **Archive for App Store**: Go to `Product > Archive`.

## Updating the App
If you make changes to your React web code (`src/`), run the following to update the native apps:

```bash
npm run build
npx cap sync
```
Then re-run the app from Android Studio or Xcode.
