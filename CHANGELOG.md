# Change log

## 2026-12-14 — Safer /clinic sign-in and PIN, security headers on the public site

- Google sign-in sessions now end on the server after 60 days (before, only the browser cookie expired), and expired ones are removed at the next sign-in and left out of the 👥 list.
- Owner PIN and patient-card password: after 5 wrong tries in 15 minutes, that lock refuses further tries for 15 minutes (message in Arabic). Unlock cookies now carry their own expiry and signature, so a copied cookie stops working after 30 minutes (PIN) or 8 hours (patient cards). Existing unlocks end once; the owner enters the PIN again.
- /clinic responses also send X-Frame-Options DENY and X-Content-Type-Options nosniff.
- New `public/_headers`: HSTS, nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy and a Permissions-Policy for the public site.
- Files: `lib/clinic.ts`, `lib/googleLogin.ts`, `functions/clinic/_middleware.ts`, `functions/clinic/api/pin.ts`, `functions/clinic/api/patient-pin.ts`, `public/_headers`, `docs/clinic-website-guide.md`. Base 4ed7476.
- Verified locally with `wrangler pages dev` and a test database: key sign-in 200, 61-day-old Google session 401, 6th wrong PIN 429, correct PIN after reset unlocks, old-style and expired cookies refused, payments 403 without PIN. Type errors and lint warnings unchanged from before; `vite build` passes.
- Rollback: revert this commit; no database migration (the `tries_*` rows in clinic_settings can be deleted).

## 2026-11-19 — Outlook appointments go to the accounts automatically

- Once an Outlook appointment's start time passes, the visit is added once to the payments list and the 2026 Google sheet (name, date, treatment, phone; money empty). Runs in the background whenever the clinic page loads appointments, up to 4 visits per run. Starts from 2026-11-19; older visits are not added.
- Skipped: all-day entries, non-patient titles, titles marked as no-show/postponed/cancelled, and appointments deleted from the page. A row the owner deletes is not added again (table `appt_pay`).
- Entering a payment for the same patient and day fills the automatic row instead of adding a second one.
- Files: `lib/appt-pay.ts` (new), `functions/clinic/api/day.ts`, `functions/clinic/api/finance.ts`. Verified with a type check and a local SQLite test of the add/skip/no-re-add rules.

## 2026-11-19 — Delete appointments from the finance page

- In المالية والحسابات, each appointment chip under the payment form now has a 🗑 button that deletes the appointment after a confirmation, using the same `/clinic/api/appt?action=delete` call as the appointments view.
- Changed file: `public/clinic/index.html`. Verified with a syntax check of the page scripts; check on the live /clinic after deploy.

## 2026-11-13 — Wheel copy and privacy

- Kept the internal prize schedule private. Public visitors see only a surprise-gift wheel.
- Added a warm non-winning message in English, Arabic, and Kurdish that thanks the visitor and invites them to try again tomorrow.


## 2026-11-13 — Public lucky wheel

- Added a multilingual “Try your luck” section to the Doctor Saleem homepage.
- The public gift is server counted in Cloudflare D1, not decided in the browser.
- Selected winning spins receive a claim code for one free consultation or scaling and polishing.
- No patient record, name, or telephone number is collected by the wheel. A winner can choose to contact the clinic through WhatsApp.
- One device can create one spin per Baghdad calendar day. Claim codes are presented to staff when booking.
- Changed files: `src/components/dental/LuckyWheel.tsx`, `src/components/dental/HomeContent.tsx`, and `functions/api/luck.ts`.
- Rollback: remove the component from `HomeContent.tsx` and delete `functions/api/luck.ts`. Existing anonymous spin records remain in D1 but are not public.
