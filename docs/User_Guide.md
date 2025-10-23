User Guide
===========

Quick start
-----------
1. Open the app in a supported browser (Chrome/Edge recommended).
2. Choose the source language (From) and target language (To) using the dropdowns.
3. Enter text manually in the left pane or click "Start Recording" and speak.
4. Click "Translate" to send the text to the server for translation.
5. Click "Speak Translation" to hear the translated text (if your device has a matching voice).

UI elements
-----------
- From / To selectors: choose languages.
- Original Text pane: type or see the speech transcript.
- Translated Text pane: displays translation results.
- Start Recording: toggles browser speech recognition (grant microphone permission).
- Translate: calls the serverless translation endpoint.
- Speak Translation: plays the translated text using your device's TTS voices.
- Clear All: resets both panes and any active recording/speech.

Tips for best results
---------------------
- Speak clearly and in short phrases for higher accuracy.
- If speech recognition performs poorly in your language, type the text instead.
- For non-Latin scripts, ensure you have fonts or OS language packs if the text renders incorrectly.

Troubleshooting
---------------
- "Speech recognition not available": your browser does not support the Web Speech API. Try Chrome/Edge.
- "Hugging Face API token not configured": set `HF_TOKEN` in `.env.local` locally or in Vercel environment variables.
- "Translation model is loading": wait a few seconds and try again (model cold-start).
- Bad or incorrect translations: try a different target model or translate via English by picking English as an intermediate language.

Security & Privacy
------------------
- Audio is transcribed client-side (browser) and only text is sent to the server. The HF token never leaves the server.
- Do not paste or upload PHI (protected health information) unless you have appropriate controls and consent.

Advanced
--------
- Developers can add models or update the direct model map in `pages/api/translate.js`.
- To deploy, add `HF_TOKEN` as a secret in Vercel and trigger a deployment.

