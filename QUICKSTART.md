# 🎯 Quick Start Guide

## Healthcare Translation Web App - Get Running in 5 Minutes!

### Prerequisites
- ✅ Node.js 18.0+ installed ([Download here](https://nodejs.org))
- ✅ Hugging Face account ([Sign up](https://huggingface.co/join))
- ✅ Modern browser (Chrome, Edge, or Safari)

---

## 🚀 Setup (3 Steps)

### Step 1: Install Dependencies (2 minutes)

```bash
# Navigate to project folder
cd healthcare-translation-app

# Install packages
npm install
```

### Step 2: Configure API Token (1 minute)

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local (use nano, vim, or any text editor)
nano .env.local
```

Add your Hugging Face token:
```env
HF_TOKEN=hf_your_actual_token_here
```

**Get your token:** https://huggingface.co/settings/tokens

### Step 3: Run the App (30 seconds)

```bash
# Start development server
npm run dev
```

Open browser: **http://localhost:3000**

---

## 📱 Using the App

### 1️⃣ Select Languages
- **From**: Source language (what you speak)
- **To**: Target language (translation output)

### 2️⃣ Record Speech
- Click **"Start Recording"** 🎤
- Grant microphone permission
- Speak clearly in selected language
- Watch real-time transcript appear

### 3️⃣ Get Translation
- Click **"Stop Recording"** (auto-translates)
- Or click **"Translate"** manually
- Wait for translation (first time: ~20 seconds)

### 4️⃣ Listen to Translation
- Click **"🔊 Speak Translation"**
- Listen to audio playback
- Click again to stop

### 5️⃣ Start Over
- Click **"🗑️ Clear All"**
- Ready for next translation

---

## 🎓 Example Use Cases

### English → Hindi (Patient Communication)
1. Select: English → Hindi
2. Say: "Where does it hurt?"
3. Translation: "दर्द कहाँ हो रहा है?"
4. Play audio for patient

### Spanish → English (Medical History)
1. Select: Spanish → English
2. Patient says: "Me duele el pecho"
3. Translation: "My chest hurts"
4. Doctor understands immediately

---

## ⚠️ First-Time Notes

### Model Loading
- **First translation**: 10-20 seconds (model loads)
- **After that**: 1-3 seconds per translation
- **Model stays active**: ~15 minutes

### Browser Permissions
- Grant microphone access when prompted
- Required for speech recognition
- Settings persist after first allow

### Internet Required
- Active internet connection needed
- Translation happens via cloud API
- Speech recognition works offline (browser-dependent)

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Speech recognition not supported" | Use Chrome or Edge |
| Microphone not working | Check browser permissions |
| Translation fails | Verify HF_TOKEN in .env.local |
| "Model loading..." | Wait 20 seconds, try again |
| No audio playback | Check system volume |

---

## 📖 Full Documentation

- **Complete Guide**: See `README.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Features**: See `FEATURES.md`

---

## 🆘 Need Help?

### Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for issues
npm run lint
```

### File Structure
```
healthcare-translation-app/
├── pages/
│   ├── index.jsx          ← Main app
│   └── api/
│       └── translate.js   ← Translation API
├── styles/
│   └── globals.css        ← All styles
├── .env.local             ← Your API token (create this)
└── package.json           ← Dependencies
```

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` created with HF_TOKEN
- [ ] Development server running (`npm run dev`)
- [ ] Browser open at localhost:3000
- [ ] Microphone permission granted
- [ ] First translation successful
- [ ] Audio playback working

---

## 🎉 You're Ready!

Your Healthcare Translation App is running!

**Next Steps:**
- Test with different languages
- Try on mobile device
- Deploy to Vercel (see DEPLOYMENT.md)
- Share with healthcare workers

---

**Questions?** Check the full README.md or open an issue.

**Happy Translating!** 🏥🌍
