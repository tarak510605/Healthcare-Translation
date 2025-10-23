Code Documentation
==================

Project structure
-----------------
- pages/
  - index.jsx — Main React page: UI, speech recognition, translate button, text-to-speech
  - api/translate.js — Serverless API route: selects model, calls Hugging Face Inference API, two-step fallback logic
  - _app.js — Next.js app wrapper
  - _document.js — HTML document: Noto Sans font links and favicon
- styles/
  - globals.css — All app styling and responsive layout
- .env.example — Template for HF_TOKEN
- README.md, DEPLOYMENT.md, QUICKSTART.md — Docs and deployment notes

AI tools and models
-------------------
- Hugging Face Inference API is used for translation calls.
- Model selection strategy:
  - Prefer Helsinki-NLP direct models for specific language pairs (e.g., `Helsinki-NLP/opus-mt-es-en`).
  - If direct pair model is unavailable, perform two-step translation: `src -> en` then `en -> tgt` using Helsinki models where available.
  - Previous experiments used mBART-50 and NLLB; Helsinki provided reliable availability via the Inference API.

Key files
---------
- `pages/index.jsx`:
  - Languages array: code, display name, preferred voice.
  - Speech recognition setup using `SpeechRecognition` or `webkitSpeechRecognition`.
  - `handleTranslate()` sends `{ text, src_lang, tgt_lang }` to `/api/translate`.
  - `speakTranslation()` chooses the best matching `speechSynthesis` voice and plays the translation.

- `pages/api/translate.js`:
  - Reads `process.env.HF_TOKEN` and validates it.
  - Uses a `modelMap` to pick a Helsinki model for a given language pair.
  - If direct model not found, tries two-step translation via English.
  - Calls the Hugging Face Inference API and parses the JSON response for translated text.

Security considerations
----------------------
- The Hugging Face token (`HF_TOKEN`) is stored server-side only. Never commit it to source control.
- Use `.env.local` for local development and Vercel project environment variables in production.
- Removed test files containing tokens and rewrote git history to purge secrets.

Operational notes
-----------------
- Model cold-starts: first request to a model may take 10–20s (model loading).
- Rate limits: handle 429 responses and implement backoff if needed.
- Speech recognition/TTS: browser and OS dependent; provide manual text input as fallback.

Where to change behavior
------------------------
- Edit supported languages in `pages/index.jsx`.
- Modify model behavior or add models in `pages/api/translate.js`.
- Add caching or retries in the API route to improve latency and reliability.

