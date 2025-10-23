# 🏥 Healthcare Translation Web App with Generative AI

A responsive, real-time multilingual healthcare translation web application powered by AI. This app enables seamless communication between patients and healthcare providers across language barriers.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.1-black)
![React](https://img.shields.io/badge/React-18.2-blue)

## 🎯 Features

- **🎤 Voice-to-Text**: Real-time speech recognition using Web Speech API
- **🌐 AI Translation**: Powered by Hugging Face's NLLB-200 model (600M parameters)
- **🔊 Text-to-Speech**: Audio playback of translated text
- **📱 Responsive Design**: Mobile-first design with pure CSS
- **🌍 20+ Languages**: Support for major world languages
- **⚡ Real-time**: Live transcript updates as you speak
- **🎨 Clean UI**: Minimal, accessible, and user-friendly interface

## 🌐 Supported Languages

English, Hindi, Spanish, French, German, Chinese, Arabic, Portuguese, Russian, Japanese, Korean, Italian, Dutch, Polish, Turkish, Vietnamese, Thai, Indonesian, Ukrainian, Romanian

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0 or higher
- A Hugging Face account and API token ([Get one here](https://huggingface.co/settings/tokens))

### Installation

1. **Clone or download this project**

```bash
cd healthcare-translation-app
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Hugging Face API token:

```env
HF_TOKEN=your_actual_huggingface_token_here
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
healthcare-translation-app/
├── pages/
│   ├── index.jsx           # Main frontend component
│   ├── _app.js             # Next.js app wrapper
│   └── api/
│       └── translate.js    # Backend translation API
├── styles/
│   └── globals.css         # Pure CSS styling
├── public/                 # Static assets
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 💻 Tech Stack

- **Frontend**: React 18.2 with JSX
- **Framework**: Next.js 14.1
- **Styling**: Pure CSS (no frameworks)
- **Translation AI**: Hugging Face (facebook/nllb-200-distilled-600M)
- **Speech Recognition**: Web Speech API
- **Text-to-Speech**: Web Speech Synthesis API
- **Deployment**: Vercel-ready

## 🔧 Usage

1. **Select Languages**: Choose source and target languages from the dropdowns
2. **Start Recording**: Click "Start Recording" and speak clearly
3. **View Transcript**: Your speech appears in real-time in the "Original Text" box
4. **Stop & Translate**: Click "Stop Recording" to auto-translate, or click "Translate" manually
5. **Listen**: Click "Speak Translation" to hear the translated text
6. **Clear**: Use "Clear All" to reset and start over

## 🌍 Browser Compatibility

- **Speech Recognition**: Chrome, Edge, Safari (iOS 14.5+)
- **Speech Synthesis**: All modern browsers
- **Best Experience**: Chrome or Edge on desktop/mobile

## 🚀 Deployment on Vercel

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository

3. **Add Environment Variable**
   - In Vercel project settings, go to "Environment Variables"
   - Add: `HF_TOKEN` = `your_huggingface_token`

4. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be live at `your-project.vercel.app`

### Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/healthcare-translation-app)

## 📝 API Routes

### POST `/api/translate`

Translates text from source language to target language.

**Request Body:**
```json
{
  "text": "Hello, how are you?",
  "src_lang": "en",
  "tgt_lang": "hi"
}
```

**Response:**
```json
{
  "translatedText": "नमस्ते, आप कैसे हैं?",
  "success": true
}
```

## 🎨 Customization

### Adding More Languages

Edit the `languages` array in `pages/index.jsx`:

```javascript
const languages = [
  { code: 'en', name: 'English', voice: 'en-US' },
  { code: 'your_code', name: 'Your Language', voice: 'your-voice-code' },
  // ... more languages
];
```

Update the `langCodeMap` in `pages/api/translate.js` with corresponding NLLB-200 codes.

### Styling

All styles are in `styles/globals.css`. Modify CSS variables in `:root` for quick theming:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #28a745;
  /* ... more variables */
}
```

## 🔐 Security Notes

- Never commit your `.env.local` file
- Keep your Hugging Face API token secret
- Use environment variables in Vercel for production

## ⚠️ Limitations

- Speech recognition requires microphone permissions
- Internet connection required for translation
- Hugging Face free tier has rate limits
- First translation may take 10-20 seconds (model loading)

## 🐛 Troubleshooting

**Speech recognition not working:**
- Ensure microphone permissions are granted
- Use Chrome or Edge browser
- Check if HTTPS is enabled (required for microphone access)

**Translation fails:**
- Verify your Hugging Face API token is correct
- Check if you've exceeded rate limits
- Wait 10-20 seconds on first use (model loading)

**Audio playback not working:**
- Check browser audio permissions
- Ensure volume is not muted
- Some languages may not have voice support in all browsers

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

Built with ❤️ for healthcare communication

## 🙏 Acknowledgments

- [Hugging Face](https://huggingface.co) for the NLLB-200 translation model
- [Next.js](https://nextjs.org) for the amazing React framework
- [Vercel](https://vercel.com) for seamless deployment

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Made with AI for Better Healthcare Communication** 🏥🌍
