# Lexi — Reading companion

An iPhone-first reading companion: scan a printed page, tap an unfamiliar word, see its definition alongside the sentence, and hear it aloud.

## MVP features
- Camera/photo capture and OCR with Tesseract.js.
- Tap recognised words for dictionary lookup.
- Dictionary definitions from dictionaryapi.dev.
- Speech playback and voice input where supported; iPhone keyboard dictation is the fallback.
- Recent lookups and saved words on the device.

## Limitations
This is a web prototype, not a signed native iOS app. The surrounding sentence is shown, but the current definition is dictionary-based rather than AI-generated contextual interpretation. OCR and dictionary lookup require internet access. Use HTTPS for camera and Home Screen installation reliability.

## Deploy
The GitHub Actions workflow at `.github/workflows/pages.yml` publishes the site to GitHub Pages on pushes to `main`. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source if needed. Open the published URL in Safari on iPhone and choose **Share → Add to Home Screen**.
