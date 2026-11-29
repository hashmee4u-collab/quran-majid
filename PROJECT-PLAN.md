# Quran Majid — Work Plan (29 November 2026)

## Safety rules
- Work on branch `quran-majid-updates-2026-11-29`; do not overwrite `main` until changes are reviewed and tested.
- Keep the current working app and existing backup files intact.
- Do not edit Quran Arabic text manually or normalize/replace Quran characters without source-by-source verification.
- Test mobile layout, audio, bookmarks, last-read, prayer settings, and PWA install/offline behavior before release.

## Repository audit
- [x] Read current `index.html` and `sw.js`.
- [x] Confirm embedded Quran dataset has 114 surahs and 6,236 ayah records.
- [x] Confirm Quran data identifies its source as `quran-simple.txt`.
- [x] Confirm PWA service worker caches the app shell and IndoPak font.
- [x] Confirm per-surah audio download/cache controls exist.
- [x] Confirm player already checks the Cache API for downloaded ayah audio.
- [ ] Verify cached audio playback on a real Android phone with network disabled.
- [ ] Verify the app shell opens after first successful online load with network disabled.

## Changes already made on this branch
- [x] Updated `sw.js` so downloaded ayah audio in `iqra92-quran-audio-v1` is served cache-first by the service worker when offline.
- [ ] Test the service-worker change on Android and desktop Chrome.

## Required work
### Quran text and Mushaf
- [ ] Compare every ayah and diacritic against an approved reference edition; do not claim accuracy until completed.
- [ ] Confirm whether the required script is Indo-Pak/Nastaleeq or the current simple/Imلاe text rendered with an IndoPak font. These are not interchangeable.
- [ ] Verify and correctly display waqf signs, sajdah signs, ruku markers, juz, manzil, hizb and page markers using trusted metadata.
- [ ] Implement an actual 16-line Mushaf view; the current front-page text is only a label, not a functioning 16-line page viewer.
- [ ] Preserve correct surah/ayah numbering and Bismillah display.

### Audio and memorization
- [ ] Fix and test continuous ayah playback and displayed-ayah synchronization.
- [ ] Add repeat counts (3/5/10/20) and selected ayah/range repetition.
- [ ] Add Hifz mode: lesson, sabqi, manzil, hide ayah/word, daily goal and progress.
- [ ] Add microphone recording only after permission handling and device testing.
- [ ] Treat automatic Quran-recitation error detection as experimental until validated by qualified reciters; browser speech recognition alone is not reliable for tajweed or exact Quran verification.

### Offline and app behavior
- [ ] Test full Quran text, font, bookmarks, last-read and downloaded audio offline.
- [ ] Add clear download progress, storage status and retry behavior.
- [ ] Keep prayer-time calculations online-aware; show last saved times offline and clearly label them as cached.
- [ ] Confirm PWA install and service-worker scope on the deployed GitHub Pages URL.

### UI and settings
- [ ] Review clean Royal Green & Gold front page.
- [ ] Verify language selection (Urdu / Nederlands / English) and translation behavior.
- [ ] Verify dark/light mode and font-size controls.
- [ ] Preserve working bookmarks, surah list and last-read behavior.

## Quran text source and attribution
- Current embedded data is labeled `quran-simple.txt`. It must be compared with a trusted source before correcting diacritics or adding marks.
- Tanzil offers verified Quran text and metadata, including optional pause and sajdah signs. If used, keep the text verbatim and follow Tanzil's attribution/link and no-modification terms: https://tanzil.net/download/
- Never silently alter Quran text. Keep a checksum and a documented source/version for any adopted text dataset.


## Human proofreading workflow (agreed 29 November 2026)
- [ ] Receive each surah proofread by a qualified Qari/Hafiz, beginning with Surah Al-Baqarah.
- [ ] Ask the reviewer to report surah name, ayah number, exact current text, exact corrected text, and the type of issue (letter/harakah/waqf/sajdah/other).
- [ ] Keep the reviewer's original marked-up document or scan as evidence; do not rely only on typed summaries where the mark is unclear.
- [ ] Record reviewer name/qualification and review date with the surah review log.
- [ ] Compare each correction against the approved Mushaf edition and a second reviewer where a Quranic text difference is uncertain.
- [ ] Apply approved corrections only to the relevant source data; never bulk replace or normalize Quran text.
- [ ] Re-check the corrected ayah in app display, audio alignment, ayah numbering, and IndoPak font.
- [ ] Mark a surah as "proofread" only after all reported points are resolved and the reviewer confirms the complete surah was checked.
- [ ] Repeat the same workflow surah-by-surah with additional Qaris and Huffaz; keep a per-surah status register.

- [x] Add Media Session metadata and lock-screen play/pause/next/previous controls to the Quran audio player.
- [ ] Test continuous long-surah playback on Android with screen locked for at least 30-60 minutes.
- [ ] If Android still stops playback, check battery optimization / background activity restrictions for Chrome or the installed PWA; do not claim guaranteed playback when the OS force-stops the app.

- [x] Keep the Quran audio element outside the replaceable ayah list so rendering another surah does not remove the active player.
- [x] Add automatic transition from the final ayah of a surah to the first ayah of the next surah, continuing through Surah An-Nas.
- [ ] Verify ayah audio numbering and transitions at surah boundaries against a trusted recitation source, especially Al-Fatiha and At-Tawbah.
- [ ] Test the installed Google Play Android app with screen locked and battery saver disabled; Android may still stop background work if the OS force-stops/restricts the app.
- [ ] Confirm whether the Play Store build is a Trusted Web Activity wrapper or another Android shell; if needed, implement native Android foreground media playback in the app wrapper for stronger background reliability.

## Android background audio architecture finding (29 November 2026)
- [x] Reviewed the active `manifest.json`: it declares a standalone web app with scope and start URL under `/quran-majid/`.
- [x] Reviewed the repository root: it contains the PWA web files and manifest, but no Android application source project or foreground media service.
- [ ] Test whether enabling Iqra92's Android "Allow background activity" setting resolves the observed screen-off interruption.
- [ ] If playback still stops, inspect the Google Play package build pipeline / Trusted Web Activity wrapper and add a native Android foreground media playback service (Media3/MediaSession) in that Android project; a web service worker alone cannot guarantee uninterrupted audio after the Android host is suspended or killed.
- [ ] After native media service work, verify lock-screen controls, notification, audio focus, headset/Bluetooth controls, and transitions across surah boundaries on real Android devices.

- [x] Reworked next-surah transition to wait until the next surah's first numbered ayah is present in the rendered page before starting playback.
- [ ] Re-test the transition from Al-Baqarah 2:286 to Aal-e-Imran 3:1 on the installed Google Play app after a new build is installed.
- [ ] Test several later surah boundaries and the final An-Nas stop behavior.
