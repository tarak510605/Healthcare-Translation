import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

export default function Home() {
  const [isRecording, setIsRecording] = useState(false);
  const [originalText, setOriginalText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const recognitionRef = useRef(null);
  const speechSynthesisRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', voice: 'en-US' },
    { code: 'hi', name: 'Hindi', voice: 'hi-IN' },
    { code: 'es', name: 'Spanish', voice: 'es-ES' },
    { code: 'fr', name: 'French', voice: 'fr-FR' },
    { code: 'de', name: 'German', voice: 'de-DE' },
    { code: 'zh', name: 'Chinese', voice: 'zh-CN' },
    { code: 'ar', name: 'Arabic', voice: 'ar-SA' },
    { code: 'pt', name: 'Portuguese', voice: 'pt-BR' },
    { code: 'ru', name: 'Russian', voice: 'ru-RU' },
    { code: 'ja', name: 'Japanese', voice: 'ja-JP' },
    { code: 'ko', name: 'Korean', voice: 'ko-KR' },
    { code: 'it', name: 'Italian', voice: 'it-IT' },
    { code: 'nl', name: 'Dutch', voice: 'nl-NL' },
    { code: 'pl', name: 'Polish', voice: 'pl-PL' },
    { code: 'tr', name: 'Turkish', voice: 'tr-TR' },
    { code: 'vi', name: 'Vietnamese', voice: 'vi-VN' },
    { code: 'th', name: 'Thai', voice: 'th-TH' },
    { code: 'id', name: 'Indonesian', voice: 'id-ID' },
    { code: 'uk', name: 'Ukrainian', voice: 'uk-UA' },
    { code: 'ro', name: 'Romanian', voice: 'ro-RO' },
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.speechSynthesis) {
        const loadVoices = () => {
          const voices = window.speechSynthesis.getVoices();
          console.log('Loaded voices:', voices.length);
        };
        
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = loadVoices;
        }
        loadVoices();
      }
      
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = languages.find(l => l.code === sourceLang)?.voice || 'en-US';

        recognition.onresult = (event) => {
          let interimTranscript = '';
          let finalTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          setOriginalText(prev => {
            const newText = prev + finalTranscript;
            return newText;
          });
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setError(`Speech recognition error: ${event.error}`);
          setIsRecording(false);
        };

        recognition.onend = () => {
          if (isRecording) {
            recognition.start();
          }
        };

        recognitionRef.current = recognition;
      } else {
        setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (recognitionRef.current) {
      const langVoice = languages.find(l => l.code === sourceLang)?.voice || 'en-US';
      recognitionRef.current.lang = langVoice;
    }
  }, [sourceLang]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      setError('Speech recognition is not available');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      if (originalText.trim()) {
        handleTranslate();
      }
    } else {
      setError('');
      setOriginalText('');
      setTranslatedText('');
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleTranslate = async () => {
    if (!originalText.trim()) {
      setError('No text to translate');
      return;
    }

    setIsTranslating(true);
    setError('');

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: originalText,
          src_lang: sourceLang,
          tgt_lang: targetLang,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.isLoading) {
          setError('Translation model is loading. Please wait a moment and try again.');
        } else {
          setError(data.error || 'Translation failed');
        }
        return;
      }

      setTranslatedText(data.translatedText);
    } catch (err) {
      console.error('Translation error:', err);
      setError('Failed to translate. Please check your connection and try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const speakTranslation = () => {
    if (!translatedText) {
      setError('No translation to speak');
      return;
    }

    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setError('Text-to-speech is not supported in this browser');
      return;
    }

    try {
      window.speechSynthesis.cancel();

      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(translatedText);
        
        const targetLangVoice = languages.find(l => l.code === targetLang)?.voice || 'en-US';
        
        const voices = window.speechSynthesis.getVoices();
        console.log('Available voices:', voices.length);
        console.log('Looking for voice with lang:', targetLangVoice);
        
        let selectedVoice = null;
        
        selectedVoice = voices.find(voice => voice.lang === targetLangVoice);
        
        if (!selectedVoice) {
          const langCode = targetLangVoice.split('-')[0];
          selectedVoice = voices.find(voice => voice.lang.startsWith(langCode));
        }
        
        if (!selectedVoice) {
          const langCode = targetLangVoice.split('-')[0];
          selectedVoice = voices.find(voice => voice.lang.toLowerCase().includes(langCode));
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          console.log('Using voice:', selectedVoice.name, selectedVoice.lang);
        } else {
          console.log('No matching voice found, using default');
        }
        
        utterance.lang = targetLangVoice;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {
          console.log('Speech started');
          setIsSpeaking(true);
          setError('');
        };
        
        utterance.onend = () => {
          console.log('Speech ended');
          setIsSpeaking(false);
        };
        
        utterance.onerror = (event) => {
          console.error('Speech error:', event);
          setIsSpeaking(false);
          if (event.error !== 'canceled' && event.error !== 'interrupted') {
            setError(`Speech not available for this language. Your device may not have ${targetLang.toUpperCase()} voice support.`);
          }
        };

        console.log('Starting speech with lang:', targetLangVoice, 'text length:', translatedText.length);
        window.speechSynthesis.speak(utterance);
      }, 100);
    } catch (error) {
      console.error('Speech synthesis error:', error);
      setIsSpeaking(false);
      setError('Failed to speak translation. Please try again.');
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const clearAll = () => {
    setOriginalText('');
    setTranslatedText('');
    setError('');
    if (isRecording) {
      toggleRecording();
    }
    if (isSpeaking) {
      stopSpeaking();
    }
  };

  return (
    <>
      <Head>
        <title>Healthcare Translation App</title>
        <meta name="description" content="Real-time multilingual healthcare translation" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container">
        <header className="header">
          <h1>
            <svg 
              style={{ width: '1.2em', height: '1.2em', verticalAlign: 'middle', marginRight: '0.3em' }} 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>
            </svg>
            Healthcare Translation
          </h1>
          <p className="subtitle">Real-time multilingual communication for healthcare</p>
        </header>

        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError('')} className="close-btn">×</button>
          </div>
        )}

        <div className="language-selector-container">
          <div className="language-selector">
            <label htmlFor="source-lang">From:</label>
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              disabled={isRecording}
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div className="swap-icon">⇄</div>

          <div className="language-selector">
            <label htmlFor="target-lang">To:</label>
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="transcript-container">
          <div className="transcript-box">
            <div className="transcript-header">
              <span>Original Text</span>
              <span className="language-badge">
                {languages.find(l => l.code === sourceLang)?.name}
              </span>
            </div>
            <div className="transcript-content" style={{ padding: 0 }}>
              <textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                placeholder={isRecording ? 'Listening... Speak now' : 'Type here or click "Start Recording"'}
                disabled={isRecording}
                style={{
                  width: '100%',
                  minHeight: '150px',
                  border: 'none',
                  background: 'transparent',
                  resize: 'vertical',
                  outline: 'none',
                  fontFamily: 'inherit',
                  fontSize: '1rem',
                  color: 'inherit',
                  padding: 'var(--spacing-md)',
                  lineHeight: '1.6'
                }}
              />
            </div>
          </div>

          <div className="transcript-box">
            <div className="transcript-header">
              <span>Translated Text</span>
              <span className="language-badge">
                {languages.find(l => l.code === targetLang)?.name}
              </span>
            </div>
            <div className="transcript-content">
              {isTranslating ? (
                <div className="loading">
                  <div className="spinner"></div>
                  <span>Translating...</span>
                </div>
              ) : translatedText ? (
                translatedText
              ) : (
                <span className="placeholder">Translation will appear here</span>
              )}
            </div>
          </div>
        </div>

        <div className="controls">
          <button
            onClick={toggleRecording}
            className={`btn btn-primary ${isRecording ? 'recording' : ''}`}
            disabled={isTranslating}
          >
            {isRecording ? (
              <>
                <span className="pulse-dot"></span>
                Stop Recording
              </>
            ) : (
              <>
                🎤 Start Recording
              </>
            )}
          </button>

          <button
            onClick={handleTranslate}
            className="btn btn-secondary"
            disabled={!originalText.trim() || isTranslating || isRecording}
          >
            {isTranslating ? 'Translating...' : '🔄 Translate'}
          </button>

          <button
            onClick={isSpeaking ? stopSpeaking : speakTranslation}
            className={`btn btn-accent ${isSpeaking ? 'speaking' : ''}`}
            disabled={!translatedText || isTranslating}
          >
            {isSpeaking ? '⏸️ Stop Speaking' : '🔊 Speak Translation'}
          </button>

          <button
            onClick={clearAll}
            className="btn btn-danger"
            disabled={isTranslating}
          >
            🗑️ Clear All
          </button>
        </div>

        <footer className="footer">
          <p className="small-text">
          </p>
        </footer>
      </main>
    </>
  );
}
