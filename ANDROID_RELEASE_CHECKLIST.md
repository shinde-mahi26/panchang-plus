# Android Release Checklist

## Free Local Build Path

1. Build the web app:

   ```powershell
   npm.cmd run build
   ```

2. Sync the web build into Android:

   ```powershell
   npx cap sync android
   ```

3. Open Android Studio:

   ```powershell
   npx cap open android
   ```

4. In Android Studio, run on a physical Android phone first. Camera and location behavior should be verified on-device.

## Production Checks Before Play Store

- Replace generated app icons and splash assets with final branded PNG assets.
- Verify camera permission copy in the palm-reading flow.
- Verify location permission copy and privacy policy.
- Keep demo auth copy visible until real server auth exists.
- Test the app on:
  - Android 10 or newer.
  - A small phone screen.
  - A large phone screen.
  - Light and dark system themes.
- Confirm HTTPS-only external calls. The app currently contacts OpenStreetMap Nominatim only for GPS reverse geocoding.
- Do not store sensitive data in localStorage.

## Play Store Notes

- Building and testing locally is free.
- Publishing to Google Play requires a Google Play Developer account.
- Generate a signed release bundle from Android Studio when you are ready to publish.

## Future Backend Requirements

When real login or event sync is added:

- Add server-side validation.
- Add per-user event ownership checks.
- Add rate limiting for auth and event endpoints.
- Add tests for date boundaries, repeating events, and unauthorized event access.
