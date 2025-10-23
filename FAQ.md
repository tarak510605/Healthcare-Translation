# ❓ Frequently Asked Questions (FAQ)

## Healthcare Translation Web App

---

## 🚀 Getting Started

### Q: What do I need to run this app?
**A:** You need:
- Node.js 18.0 or higher
- A Hugging Face account (free)
- A modern web browser (Chrome/Edge recommended)
- A working microphone
- Internet connection

### Q: How do I get a Hugging Face API token?
**A:** 
1. Go to https://huggingface.co
2. Sign up or log in
3. Click your profile → Settings → Access Tokens
4. Click "New token"
5. Give it a name and select "Read" permissions
6. Click "Generate" and copy the token

### Q: Is this free to use?
**A:** Yes! The app uses:
- Free browser APIs (Speech Recognition, TTS)
- Free Hugging Face tier (with rate limits)
- Free Vercel hosting (generous limits)

### Q: How long does setup take?
**A:** About 5 minutes:
- 2 minutes: Install dependencies
- 1 minute: Configure API token
- 30 seconds: Start server
- 1.5 minutes: Test features

---

## 🎤 Speech Recognition

### Q: Why isn't speech recognition working?
**A:** Check these:
1. Are you using Chrome or Edge? (Safari works on iOS 14.5+)
2. Did you grant microphone permissions?
3. Is your microphone connected and working?
4. Are you on HTTPS? (localhost is OK for development)
5. Check browser console for errors

### Q: Which browsers support speech recognition?
**A:** 
- ✅ Chrome (Desktop & Mobile) - Best support
- ✅ Edge (Desktop & Mobile) - Best support
- ✅ Safari (iOS 14.5+, macOS Ventura+) - Good support
- ❌ Firefox - Not supported
- ❌ Opera - Limited support

### Q: Can I use this offline?
**A:** Partially:
- ✅ Speech recognition: Works offline in some browsers
- ❌ Translation: Requires internet (uses Hugging Face API)
- ✅ Text-to-speech: Works offline (browser built-in)

### Q: Why is the transcript inaccurate?
**A:** Common causes:
- Background noise
- Speaking too fast or unclear
- Wrong source language selected
- Low-quality microphone
- Accent/dialect differences

**Tip:** Speak clearly, at normal pace, in a quiet environment.

### Q: Can multiple people speak at once?
**A:** No, the app captures one audio stream. For best results, have one person speak at a time.

---

## 🌐 Translation

### Q: Why is the first translation so slow?
**A:** The AI model needs to "wake up" (cold start). This takes 10-20 seconds the first time. After that, translations are fast (1-3 seconds).

### Q: Why does translation fail sometimes?
**A:** Common reasons:
1. **Model loading** - Wait 20 seconds and retry
2. **No internet** - Check your connection
3. **Invalid API token** - Verify in .env.local
4. **Rate limiting** - Wait a minute and try again
5. **Empty text** - Record some speech first

### Q: How accurate are the translations?
**A:** The NLLB-200 model is trained on 200 languages and performs well for:
- ✅ Common languages (English, Spanish, French, Hindi, etc.)
- ✅ General conversations
- ✅ Medical terms (decent, but verify critical info)

**Note:** Always verify important medical translations with a professional interpreter.

### Q: Can I translate long paragraphs?
**A:** Yes, but:
- Very long texts may take longer
- API has character limits (check Hugging Face docs)
- For best results, keep translations under 500 words

### Q: Which languages are supported?
**A:** 20 languages:
English, Hindi, Spanish, French, German, Chinese, Arabic, Portuguese, Russian, Japanese, Korean, Italian, Dutch, Polish, Turkish, Vietnamese, Thai, Indonesian, Ukrainian, Romanian

More can be added by editing the code.

### Q: Can I add more languages?
**A:** Yes! The NLLB-200 model supports 200 languages. To add more:
1. Edit `pages/index.jsx` - Add to `languages` array
2. Edit `pages/api/translate.js` - Add to `langCodeMap`
3. Find NLLB language codes here: https://github.com/facebookresearch/flores/blob/main/flores200/README.md

---

## 🔊 Text-to-Speech

### Q: Why is there no audio playback?
**A:** Check:
1. System volume not muted
2. Browser audio permissions granted
3. Translation completed successfully
4. Audio device connected
5. Try a different browser

### Q: Can I change the voice?
**A:** Currently, the app uses the default browser voice for each language. In a future version, you could add voice selection. The voices available depend on your operating system.

### Q: Why does the audio sound robotic?
**A:** Voice quality depends on:
- Operating system (Windows, macOS, iOS have better voices)
- Browser (some have better TTS engines)
- Language (some languages have more voice options)

**Better voices:**
- macOS/iOS: Use Siri voices (high quality)
- Windows: Download additional voice packs
- Android: Install Google TTS

### Q: Can I adjust speech speed?
**A:** Currently set to 0.9x (slightly slower for clarity). You can modify this in `pages/index.jsx`:

```javascript
utterance.rate = 0.9;  // Change this value (0.1 to 10)
```

---

## 🐛 Troubleshooting

### Q: I get "HF_TOKEN not configured" error
**A:** 
1. Check if `.env.local` file exists in project root
2. Open `.env.local` and verify token is there
3. Token should look like: `HF_TOKEN=hf_xxxxxxxxxxxxx`
4. Restart development server: `npm run dev`
5. If deployed on Vercel, add token in project settings

### Q: Page won't load / blank screen
**A:** Try:
1. Check browser console for errors (F12)
2. Verify all dependencies installed: `npm install`
3. Clear browser cache
4. Restart development server
5. Check if port 3000 is already in use

### Q: "Speech recognition not supported" error
**A:** 
- Use Chrome or Edge browser
- Speech recognition is not available in all browsers
- Firefox doesn't support it yet

### Q: Translation returns empty result
**A:** This is rare but can happen if:
- Text is too short or just whitespace
- Language pair not supported
- API error
- Try recording again with clearer speech

### Q: npm install fails
**A:** 
1. Check Node.js version: `node --version` (needs 18.0+)
2. Delete `node_modules` folder
3. Delete `package-lock.json`
4. Run `npm install` again
5. Check internet connection

---

## 🚀 Deployment

### Q: How do I deploy to Vercel?
**A:** See `DEPLOYMENT.md` for complete guide. Quick steps:
1. Push code to GitHub
2. Import project in Vercel
3. Add `HF_TOKEN` environment variable
4. Deploy!

### Q: Can I deploy to other platforms?
**A:** Yes! The app is a standard Next.js app. You can deploy to:
- ✅ Vercel (recommended, easiest)
- ✅ Netlify
- ✅ AWS Amplify
- ✅ Digital Ocean
- ✅ Any Node.js hosting

### Q: Is HTTPS required?
**A:** Yes, for production:
- Microphone access requires HTTPS
- Vercel provides HTTPS automatically
- localhost works without HTTPS (development only)

### Q: How much does hosting cost?
**A:** 
- **Vercel Free Tier:** Unlimited personal projects, 100GB bandwidth
- **Hugging Face Free Tier:** Rate limited but sufficient for testing
- **For production:** Consider upgrading Hugging Face plan (~$9/mo for faster responses)

---

## 🔒 Security & Privacy

### Q: Is my speech data stored?
**A:** No. The app:
- Processes speech in browser (Web Speech API)
- Sends only text to translation API
- No database or storage
- Data cleared on page refresh
- No tracking or analytics (by default)

### Q: Is this HIPAA compliant?
**A:** No. This MVP is not HIPAA compliant because:
- Uses third-party API (Hugging Face)
- No data encryption at rest
- No audit logging
- No BAA (Business Associate Agreement)

For HIPAA compliance, you'd need to:
- Self-host the translation model
- Add encryption
- Implement audit logs
- Get legal compliance review

### Q: Can I use this for real medical situations?
**A:** This is a prototype/MVP. For real medical use:
- ⚠️ Always verify translations with professional interpreters
- ⚠️ Don't rely solely on AI for critical medical decisions
- ⚠️ Ensure patient privacy compliance
- ⚠️ Consider using certified medical translation services

### Q: Where is my Hugging Face token stored?
**A:** 
- Development: In `.env.local` (never committed to git)
- Production: In Vercel environment variables (encrypted)
- Never exposed to browser/client side
- Only used server-side in API route

---

## 🎨 Customization

### Q: Can I change the colors?
**A:** Yes! Edit `styles/globals.css`:

```css
:root {
  --primary-color: #0066cc;  /* Change this */
  --secondary-color: #28a745; /* And this */
  /* ... more colors */
}
```

### Q: Can I add my logo?
**A:** Yes:
1. Add logo image to `public/` folder (e.g., `public/logo.png`)
2. Edit `pages/index.jsx`:
```jsx
<header className="header">
  <img src="/logo.png" alt="Logo" width={50} height={50} />
  <h1>🏥 Healthcare Translation</h1>
</header>
```

### Q: Can I modify the UI layout?
**A:** Yes! Edit:
- `pages/index.jsx` - JSX structure
- `styles/globals.css` - Styling

The code is clean and well-commented for easy modification.

### Q: Can I use Tailwind CSS instead?
**A:** The project was built with pure CSS as requested, but you can add Tailwind:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
Then follow Tailwind docs to configure.

---

## 📱 Mobile & Browsers

### Q: Does this work on mobile?
**A:** Yes! Fully responsive:
- ✅ iOS (Safari, Chrome)
- ✅ Android (Chrome, Edge)
- Mobile-first design
- Touch-friendly buttons

### Q: Can I install this as an app?
**A:** Not currently, but you can convert it to a PWA (Progressive Web App):
1. Add `manifest.json`
2. Add service worker
3. Users can then "Add to Home Screen"

### Q: Does it work on tablets?
**A:** Yes, optimized for tablets with responsive breakpoints at 600px and 900px.

---

## ⚡ Performance

### Q: How can I make translations faster?
**A:** 
1. **Upgrade Hugging Face plan** - Faster inference
2. **Keep model warm** - Use it regularly
3. **Use shorter texts** - Translate in chunks
4. **Consider paid alternatives** - Google Cloud Translation, AWS Translate

### Q: Why is the page slow to load?
**A:** Check:
- Internet connection speed
- Browser cache (try clearing)
- Vercel edge deployment (should be fast globally)
- Run `npm run build` for production build

### Q: How much bandwidth does this use?
**A:** Very little:
- Initial page load: ~200KB
- Each translation: ~1-5KB
- Audio is generated locally (no download)
- Speech recognition is local (no upload until stop)

---

## 🔧 Development

### Q: Can I contribute to this project?
**A:** Yes! If this is open source:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### Q: How do I add a new feature?
**A:** 
1. Read `FEATURES.md` for architecture
2. Plan your feature
3. Add to appropriate files
4. Test thoroughly (see `TESTING.md`)
5. Update documentation

### Q: Is there a test suite?
**A:** Currently manual testing (see `TESTING.md`). You can add:
- Jest for unit tests
- React Testing Library for component tests
- Playwright/Cypress for E2E tests

### Q: How do I debug issues?
**A:** 
1. Open browser console (F12)
2. Check Network tab for API calls
3. Check Console tab for JavaScript errors
4. Add `console.log()` statements in code
5. Use React DevTools extension

---

## 📊 Usage & Limits

### Q: What are the Hugging Face rate limits?
**A:** Free tier limits:
- Rate limited (exact limits vary)
- May queue requests during high usage
- First request takes longer (model loading)

For specifics, check: https://huggingface.co/pricing

### Q: Can I use this commercially?
**A:** Check:
- ✅ Code: MIT License (if specified)
- ✅ Next.js: MIT License
- ✅ React: MIT License
- ⚠️ Hugging Face: Check their terms of service
- ⚠️ Web Speech API: Browser-specific terms

### Q: How many users can this handle?
**A:** Depends on:
- Vercel plan (free tier is generous)
- Hugging Face plan
- Concurrent users

**Free tier estimate:**
- ~1000 translations/day
- ~10 concurrent users
- For more, upgrade to paid plans

---

## 🆘 Getting Help

### Q: Where can I find more help?
**A:** 
1. **Documentation:**
   - `README.md` - General overview
   - `QUICKSTART.md` - Fast setup
   - `DEPLOYMENT.md` - Deploy guide
   - `FEATURES.md` - Deep dive
   - `TESTING.md` - Test checklist

2. **Code:**
   - Read inline comments
   - Check browser console
   - Review `PROJECT_STRUCTURE.md`

3. **Community:**
   - Open GitHub issue (if open source)
   - Stack Overflow (tag: nextjs, react)
   - Vercel Discord
   - Hugging Face forums

### Q: How do I report a bug?
**A:** 
1. Check if it's already reported
2. Gather info:
   - Browser version
   - Error messages
   - Steps to reproduce
3. Open an issue with details

### Q: Can I request a feature?
**A:** Yes! Open a feature request with:
- Clear description
- Use case
- Expected behavior
- Mockups (if applicable)

---

## 🎓 Learning Resources

### Q: I'm new to Next.js, where do I start?
**A:** 
- Next.js tutorial: https://nextjs.org/learn
- React docs: https://react.dev
- This project's code (well-commented!)

### Q: How does the translation model work?
**A:** 
- Read about NLLB: https://ai.meta.com/research/no-language-left-behind/
- Hugging Face docs: https://huggingface.co/docs
- Machine learning basics

### Q: Where can I learn about Web Speech API?
**A:** 
- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- Web.dev articles
- This project's implementation in `pages/index.jsx`

---

## 📞 Still Have Questions?

**Check the documentation:**
- `README.md` - Main guide
- `QUICKSTART.md` - Fast start
- `DEPLOYMENT.md` - Deployment help
- `FEATURES.md` - Technical details
- `TESTING.md` - Testing guide
- `PROJECT_STRUCTURE.md` - Code organization

**Or:**
- Open an issue on GitHub
- Check browser console for errors
- Review the code (it's well-commented!)

---

**Last Updated:** October 2025  
**Version:** 1.0.0

**Happy Translating!** 🏥🌍
