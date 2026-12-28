# Lexi — Reading companion

Lexi is an iPhone-first reading companion with book-specific reading sessions and an AI explanation backend.

## Features
- Camera/photo scanning: pages are read by a vision model through the Worker's `/ocr` route (Llama 4 Scout, falling back to Mistral Small 3.1, then Llama 3.2 Vision). Tesseract.js runs on-device to locate the text block, power text selection, and act as an offline fallback.
- Book sessions with title, author, reader notes, saved OCR passages and per-book conversation history.
- AI explanations and book Q&A through a Cloudflare Worker using Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`).
- Saved words stored locally in the browser.

## Context and copyright boundaries
A book title alone does not give the model access to the full book. Lexi sends the reader's saved OCR passages, notes, current sentence and session chat to the model. The worker instructs the model not to invent book-specific facts and to say when the supplied context is insufficient. It should paraphrase rather than reproduce long copyrighted passages.

## Deploy the AI backend
1. Create/sign in to a Cloudflare account and open **Workers & Pages**.
2. Create a Worker named `lexi-reading-ai` and deploy the contents of `worker.js` (or use Wrangler with `wrangler.toml`).
3. In the Worker **Settings → Bindings**, add an **AI** binding named exactly `AI` and deploy again. The binding must be available as `env.AI`.
4. Copy the Worker URL. In `index.html`, replace `https://YOUR-WORKER.workers.dev/ask` in `AI_ENDPOINT` with `https://YOUR-WORKER.workers.dev/ask` using your actual Worker subdomain.
5. Commit the updated `index.html`; GitHub Actions will publish the frontend.

The selected model is open-weight, but inference is provided by Cloudflare and is subject to its current model availability, account eligibility and usage limits. This repository does not contain an AI provider API key. The Worker restricts browser CORS to the Lexi GitHub Pages origin; this is not authentication and is not sufficient protection against all automated abuse. Add Cloudflare rate limiting or an authenticated access layer before public promotion.

## Deploy the website
GitHub Actions publishes the static site to GitHub Pages on pushes to `main`. Open the published URL in Safari on iPhone and choose **Share → Add to Home Screen**.

## Storage
Book sessions, OCR passages, conversation history and saved words are stored in browser local storage on that device. They are not synced between devices. Scanned passages are sent to the AI provider when asking a question in a session.
