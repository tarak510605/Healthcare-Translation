# 🧪 Testing Guide - Healthcare Translation App

## Manual Testing Checklist

Use this guide to thoroughly test all features before deployment.

---

## ✅ Pre-Testing Setup

- [ ] Development server running (`npm run dev`)
- [ ] Browser: Chrome or Edge (recommended)
- [ ] Microphone connected and working
- [ ] Internet connection active
- [ ] `.env.local` configured with valid HF_TOKEN
- [ ] Browser console open (F12) for debugging

---

## 🎤 Speech Recognition Tests

### Test 1: Basic Recording
- [ ] Click "Start Recording"
- [ ] Browser prompts for microphone permission
- [ ] Grant permission
- [ ] Button changes to "Stop Recording" with red background
- [ ] Pulse animation visible on button
- [ ] Speak a simple sentence
- [ ] Text appears in "Original Text" box
- [ ] Text updates in real-time as you speak
- [ ] Click "Stop Recording"
- [ ] Recording stops
- [ ] Button returns to "Start Recording"

### Test 2: Continuous Recognition
- [ ] Start recording
- [ ] Speak multiple sentences without pausing
- [ ] All sentences captured correctly
- [ ] No cut-off between sentences
- [ ] Stop recording
- [ ] Full transcript visible

### Test 3: Language Switching
- [ ] Select Spanish as source language
- [ ] Start recording
- [ ] Speak in Spanish (e.g., "Hola, ¿cómo estás?")
- [ ] Spanish words captured correctly
- [ ] Stop recording
- [ ] Change source to French
- [ ] Start new recording
- [ ] Speak in French
- [ ] French words captured correctly

### Test 4: Error Handling
- [ ] Deny microphone permission
- [ ] Error message appears
- [ ] Try recording again
- [ ] Appropriate error shown
- [ ] Re-grant permission in browser settings
- [ ] Recording works after permission granted

---

## 🌐 Translation Tests

### Test 5: Basic Translation
- [ ] Record English sentence: "Hello, how are you?"
- [ ] Stop recording
- [ ] Translation automatically starts
- [ ] Loading spinner appears
- [ ] "Translating..." text visible
- [ ] Translation appears in "Translated Text" box
- [ ] Translation is accurate

### Test 6: Manual Translation
- [ ] Record text
- [ ] Stop recording (don't wait for auto-translate)
- [ ] Click "Translate" button manually
- [ ] Translation starts
- [ ] Results appear correctly

### Test 7: Multiple Languages
Test each language pair:
- [ ] English → Hindi
- [ ] English → Spanish
- [ ] Spanish → English
- [ ] French → English
- [ ] English → Arabic (RTL test)
- [ ] Chinese → English
- [ ] Hindi → Spanish
- [ ] Any → Any (random pairs)

### Test 8: Long Text
- [ ] Record a long paragraph (5+ sentences)
- [ ] Translate
- [ ] Full text translated correctly
- [ ] Scroll works in transcript boxes
- [ ] No text cut-off

### Test 9: Special Characters
- [ ] Record text with numbers: "I have 5 appointments"
- [ ] Record text with punctuation: "Hello! How are you?"
- [ ] Record text with special characters
- [ ] All characters preserved in translation

### Test 10: Error Cases
- [ ] Try translating without recording anything
- [ ] Error message: "No text to translate"
- [ ] Try with invalid/empty text
- [ ] Appropriate error shown
- [ ] Test with network disconnected
- [ ] Connection error shown
- [ ] Reconnect and retry
- [ ] Works after reconnection

---

## 🔊 Text-to-Speech Tests

### Test 11: Basic Playback
- [ ] Complete a translation
- [ ] Click "Speak Translation"
- [ ] Audio plays immediately
- [ ] Button changes to "Stop Speaking"
- [ ] Audio matches translated text
- [ ] Pronunciation is clear
- [ ] Click "Stop Speaking"
- [ ] Audio stops immediately
- [ ] Button returns to "Speak Translation"

### Test 12: Multiple Languages
Test audio for each language:
- [ ] English audio (clear American/British accent)
- [ ] Hindi audio (correct pronunciation)
- [ ] Spanish audio (clear pronunciation)
- [ ] French audio (correct accent)
- [ ] Arabic audio (RTL language test)
- [ ] Chinese audio (tonal pronunciation)
- [ ] Japanese audio (correct pronunciation)

### Test 13: Audio Controls
- [ ] Start audio playback
- [ ] Wait for completion naturally
- [ ] Button automatically resets
- [ ] Start playback again
- [ ] Stop mid-playback
- [ ] Audio stops immediately
- [ ] Start new translation while audio playing
- [ ] Previous audio stops automatically

---

## 🎨 UI/UX Tests

### Test 14: Responsive Design - Mobile
- [ ] Open in mobile view (DevTools or actual phone)
- [ ] All elements visible
- [ ] No horizontal scroll
- [ ] Buttons large enough to tap
- [ ] Text readable (not too small)
- [ ] Language selectors usable
- [ ] Transcript boxes readable
- [ ] Controls stack vertically

### Test 15: Responsive Design - Tablet
- [ ] Open in tablet view (768px width)
- [ ] Layout adjusts appropriately
- [ ] 2-column button layout works
- [ ] All features accessible
- [ ] No layout breaks

### Test 16: Responsive Design - Desktop
- [ ] Open in desktop view (1200px+ width)
- [ ] Two-column transcript layout
- [ ] Four-column button layout
- [ ] Proper spacing and padding
- [ ] Centered container
- [ ] No excessive whitespace

### Test 17: Button States
Check each button:
- [ ] Hover effect works (elevation)
- [ ] Active state works (press down)
- [ ] Disabled state visible (opacity)
- [ ] Loading state works (spinner)
- [ ] Recording state (red pulse)
- [ ] Speaking state (pulse)

### Test 18: Visual Feedback
- [ ] Error banner appears/disappears correctly
- [ ] Error banner has close button
- [ ] Loading spinner visible during translation
- [ ] Language badges show correct languages
- [ ] Placeholder text appears when empty
- [ ] Animations smooth (no jank)

---

## 🔄 State Management Tests

### Test 19: State Transitions
- [ ] Start recording → recording state active
- [ ] Stop recording → recording state inactive
- [ ] Start translation → translating state active
- [ ] End translation → translating state inactive
- [ ] Start speaking → speaking state active
- [ ] End speaking → speaking state inactive

### Test 20: Button Enable/Disable
- [ ] "Start Recording" enabled by default
- [ ] "Translate" disabled when no text
- [ ] "Translate" disabled while recording
- [ ] "Translate" enabled with text
- [ ] "Speak Translation" disabled without translation
- [ ] "Speak Translation" enabled with translation
- [ ] All buttons disabled during translation

### Test 21: Clear Functionality
- [ ] Add text to both boxes
- [ ] Start audio playback
- [ ] Click "Clear All"
- [ ] Both transcript boxes empty
- [ ] Audio stops
- [ ] Error cleared
- [ ] All states reset
- [ ] Ready for new input

---

## 🔒 Security Tests

### Test 22: Environment Variables
- [ ] API token not visible in browser DevTools
- [ ] API token not in source code (view-source)
- [ ] API token not in Network tab responses
- [ ] Token only used server-side

### Test 23: Input Validation
- [ ] API handles empty text
- [ ] API handles very long text
- [ ] API handles special characters
- [ ] API handles SQL injection attempts (if applicable)
- [ ] API handles XSS attempts

### Test 24: Error Messages
- [ ] No sensitive info in error messages
- [ ] No API tokens in errors
- [ ] No stack traces exposed
- [ ] User-friendly error text

---

## 🚀 Performance Tests

### Test 25: Load Time
- [ ] Page loads in < 3 seconds
- [ ] All styles load immediately
- [ ] No FOUC (Flash of Unstyled Content)
- [ ] Images/icons load quickly

### Test 26: Translation Speed
- [ ] First translation: 10-20 seconds (acceptable)
- [ ] Second translation: < 3 seconds
- [ ] Subsequent translations: < 3 seconds
- [ ] Model stays warm for 15 minutes

### Test 27: UI Responsiveness
- [ ] Buttons respond immediately to clicks
- [ ] Dropdowns open instantly
- [ ] No lag in text input/display
- [ ] Smooth animations (60fps)
- [ ] No blocking operations

---

## 🌐 Browser Compatibility Tests

### Test 28: Chrome/Edge
- [ ] All features work
- [ ] Speech recognition works
- [ ] Audio playback works
- [ ] UI renders correctly
- [ ] No console errors

### Test 29: Safari (Desktop)
- [ ] Core features work
- [ ] Speech recognition (may have limitations)
- [ ] Audio playback works
- [ ] UI renders correctly

### Test 30: Safari (iOS)
- [ ] Mobile layout correct
- [ ] Touch interactions work
- [ ] Speech recognition works (iOS 14.5+)
- [ ] Audio plays through speaker
- [ ] Microphone permission works

### Test 31: Firefox
- [ ] UI renders correctly
- [ ] Speech recognition not supported (expected)
- [ ] Appropriate error message shown
- [ ] Audio playback works
- [ ] Manual text input alternative?

---

## 🎯 Edge Cases

### Test 32: Network Issues
- [ ] Start with no internet
- [ ] Appropriate error message
- [ ] Recording still works (browser-based)
- [ ] Translation fails gracefully
- [ ] Reconnect internet
- [ ] Retry translation
- [ ] Works after reconnection

### Test 33: Model Cold Start
- [ ] First translation of the day
- [ ] 503 error expected (model loading)
- [ ] Friendly error message shown
- [ ] "Model is loading, please wait" message
- [ ] Retry after 20 seconds
- [ ] Translation succeeds

### Test 34: Rate Limiting
- [ ] Make many rapid translations
- [ ] Check if rate limited
- [ ] Appropriate error message
- [ ] Wait and retry
- [ ] Works after cooldown

### Test 35: Multiple Tabs
- [ ] Open app in two browser tabs
- [ ] Use both simultaneously
- [ ] Both work independently
- [ ] No shared state issues
- [ ] No conflicts

---

## 📱 Accessibility Tests

### Test 36: Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Focus indicators visible
- [ ] Enter key activates buttons
- [ ] Space key activates buttons
- [ ] Dropdowns navigable with arrow keys

### Test 37: Screen Reader (Optional)
- [ ] Use screen reader (NVDA, JAWS, VoiceOver)
- [ ] All text readable
- [ ] Button labels announced
- [ ] State changes announced
- [ ] Errors announced

### Test 38: High Contrast Mode
- [ ] Enable high contrast in OS
- [ ] All text still readable
- [ ] Buttons still visible
- [ ] Borders visible
- [ ] Focus indicators enhanced

---

## 📊 Final Verification

### Test 39: End-to-End Flow
Complete full workflow without interruption:
- [ ] Open app
- [ ] Select languages (English → Hindi)
- [ ] Start recording
- [ ] Speak: "Hello, I need help with my medication"
- [ ] Stop recording
- [ ] Wait for auto-translation
- [ ] Translation appears correctly
- [ ] Click "Speak Translation"
- [ ] Listen to Hindi audio
- [ ] Translation sounds correct
- [ ] Click "Clear All"
- [ ] Start new translation
- [ ] Repeat with different languages

### Test 40: Production Readiness
- [ ] No console errors
- [ ] No console warnings
- [ ] All assets load
- [ ] HTTPS enabled (required for production)
- [ ] Environment variables configured
- [ ] Build completes successfully (`npm run build`)
- [ ] Production build runs (`npm start`)
- [ ] Ready for deployment

---

## 📝 Test Results Template

```
Test Date: _____________
Tester: _____________
Browser: _____________
OS: _____________

Tests Passed: ____ / 40
Tests Failed: ____ / 40

Failed Tests:
1. Test #___: Issue description
2. Test #___: Issue description
3. Test #___: Issue description

Critical Issues:
- [ ] Issue 1
- [ ] Issue 2

Minor Issues:
- [ ] Issue 1
- [ ] Issue 2

Notes:
_________________________________
_________________________________
_________________________________

Ready for Deployment: YES / NO
```

---

## 🎉 Testing Complete!

If all critical tests pass, your app is ready for deployment!

**Next Steps:**
1. Document any known issues
2. Create deployment plan
3. Deploy to Vercel
4. Test production environment
5. Monitor for errors

**Happy Testing!** 🧪✨
