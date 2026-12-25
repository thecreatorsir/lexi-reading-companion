# Lexi — Reading companion

Lexi is an iPhone-first reading companion. Scan a printed page, tap an unfamiliar word, see dictionary meanings alongside its sentence, and hear the explanation.

## Current prototype
- Mobile-first reading interface.
- Camera/photo capture with OCR powered by Tesseract.js.
- Tap recognised words to look them up.
- Optional sentence input for typed or spoken word lookups.
- Dictionary data from dictionaryapi.dev; multiple senses are shown when available, with a lightweight sentence-overlap ranking when context is supplied.
- Speech playback, recent lookups, and locally saved words.

## Important limitations
- This is a web prototype, not a signed native iOS app.
- Context selection is currently a lightweight heuristic over dictionary definitions and examples, not an AI language-model interpretation. Literary nuance and ambiguous cases can still need a human reader. A secure backend and AI context service would be the next major upgrade; do not put an API key in this static client.
- OCR and dictionary lookup require internet access. Speech recognition support varies by browser; iPhone keyboard dictation is available as a fallback.
- Saved words are stored in the current browser on the current device.

## Deploy
GitHub Actions publishes the site to GitHub Pages on pushes to `main`. The service worker cache version is bumped when the app shell changes. Open the published URL in Safari on iPhone and choose **Share → Add to Home Screen**.
