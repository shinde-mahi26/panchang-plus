# Security Notes

## Current State

- Authentication is intentionally demo-only. OTP verification happens in the browser and accepts any six digits.
- The app has no backend, no server-side sessions, and no personal event CRUD yet.
- Onboarding status is stored in `localStorage`; sensitive data must not be stored there.
- GPS reverse geocoding may send latitude and longitude to OpenStreetMap Nominatim.
- Camera-based palm reading runs locally and is for entertainment.

## Browser Security Headers

Static hosting headers are defined in:

- `public/_headers` for Netlify and Cloudflare Pages style hosts.
- `vercel.json` for Vercel.

These include CSP, HSTS, frame protection, content sniffing protection, referrer policy, and permissions policy for camera/geolocation.

## Future Backend Requirements

When a backend is added:

- Validate every request server-side.
- Rate limit OTP, login, event creation, event update, and import endpoints.
- Authorize every event read/write by authenticated user id.
- Never trust client-provided owner ids.
- Store sessions in secure, HttpOnly, SameSite cookies or use short-lived tokens with refresh protection.
- Add CSRF protection for cookie-authenticated writes.

## Future Event CRUD Requirements

When personal events are added:

- Sanitize event titles and notes with `sanitizeEventDraft` before storage.
- Escape text in all UI rendering. Avoid `dangerouslySetInnerHTML`.
- Add tests for:
  - Date parsing and timezone boundaries.
  - Event start/end validation.
  - Repeating event expansion.
  - Per-user event ownership.
  - Rejection of unauthorized reads, updates, and deletes.
