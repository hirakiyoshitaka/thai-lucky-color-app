# Detailed Astro Fortune

- Date: 2026-05-17
- Task: 「もっと詳しい運勢を見る」を充実させ、開いた日から7日分の運勢カレンダーを占星占いで表示する。

## Changes

- Replaced the dummy premium section with detailed astrology-style fortune content.
- Added 12 zodiac signs, moon phase labels, planetary themes, and deterministic 7-day calendar rendering from the app open date.
- Added responsive styling for insight cards and 7-day calendar rows.
- Updated README, SPEC, and test checks for the new behavior.

## Verification

- `node --check app/app.js`: OK
- `bash scripts/test.sh`: OK
- `bash scripts/doctor.sh`: OK

## Notes

- No external API, login, database, or paid service was added.
- The fortune text is generated locally and deterministically from the current open date and selected weekday color profile.
