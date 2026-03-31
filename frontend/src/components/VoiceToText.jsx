import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8001'

const LANGUAGES = [
  { name: 'Afrikaans', code: 'af' },
  { name: 'Albanian', code: 'sq' },
  { name: 'Amharic', code: 'am' },
  { name: 'Arabic', code: 'ar' },
  { name: 'Armenian', code: 'hy' },
  { name: 'Assamese', code: 'as' },
  { name: 'Azerbaijani', code: 'az' },
  { name: 'Bashkir', code: 'ba' },
  { name: 'Basque', code: 'eu' },
  { name: 'Belarusian', code: 'be' },
  { name: 'Bengali', code: 'bn' },
  { name: 'Bosnian', code: 'bs' },
  { name: 'Breton', code: 'br' },
  { name: 'Bulgarian', code: 'bg' },
  { name: 'Burmese', code: 'my' },
  { name: 'Catalan', code: 'ca' },
  { name: 'Chinese', code: 'zh' },
  { name: 'Croatian', code: 'hr' },
  { name: 'Czech', code: 'cs' },
  { name: 'Danish', code: 'da' },
  { name: 'Dutch', code: 'nl' },
  { name: 'English', code: 'en' },
  { name: 'Estonian', code: 'et' },
  { name: 'Faroese', code: 'fo' },
  { name: 'Finnish', code: 'fi' },
  { name: 'French', code: 'fr' },
  { name: 'Galician', code: 'gl' },
  { name: 'Georgian', code: 'ka' },
  { name: 'German', code: 'de' },
  { name: 'Greek', code: 'el' },
  { name: 'Gujarati', code: 'gu' },
  { name: 'Haitian Creole', code: 'ht' },
  { name: 'Hausa', code: 'ha' },
  { name: 'Hawaiian', code: 'haw' },
  { name: 'Hebrew', code: 'he' },
  { name: 'Hindi', code: 'hi' },
  { name: 'Hungarian', code: 'hu' },
  { name: 'Icelandic', code: 'is' },
  { name: 'Indonesian', code: 'id' },
  { name: 'Italian', code: 'it' },
  { name: 'Japanese', code: 'ja' },
  { name: 'Javanese', code: 'jv' },
  { name: 'Kannada', code: 'kn' },
  { name: 'Kazakh', code: 'kk' },
  { name: 'Khmer', code: 'km' },
  { name: 'Korean', code: 'ko' },
  { name: 'Lao', code: 'lo' },
  { name: 'Latin', code: 'la' },
  { name: 'Latvian', code: 'lv' },
  { name: 'Lithuanian', code: 'lt' },
  { name: 'Luxembourgish', code: 'lb' },
  { name: 'Macedonian', code: 'mk' },
  { name: 'Malagasy', code: 'mg' },
  { name: 'Malay', code: 'ms' },
  { name: 'Malayalam', code: 'ml' },
  { name: 'Maltese', code: 'mt' },
  { name: 'Maori', code: 'mi' },
  { name: 'Marathi', code: 'mr' },
  { name: 'Mongolian', code: 'mn' },
  { name: 'Nepali', code: 'ne' },
  { name: 'Norwegian', code: 'no' },
  { name: 'Occitan', code: 'oc' },
  { name: 'Pashto', code: 'ps' },
  { name: 'Persian', code: 'fa' },
  { name: 'Polish', code: 'pl' },
  { name: 'Portuguese', code: 'pt' },
  { name: 'Punjabi', code: 'pa' },
  { name: 'Romanian', code: 'ro' },
  { name: 'Russian', code: 'ru' },
  { name: 'Sanskrit', code: 'sa' },
  { name: 'Serbian', code: 'sr' },
  { name: 'Shona', code: 'sn' },
  { name: 'Sindhi', code: 'sd' },
  { name: 'Sinhala', code: 'si' },
  { name: 'Slovak', code: 'sk' },
  { name: 'Slovenian', code: 'sl' },
  { name: 'Somali', code: 'so' },
  { name: 'Spanish', code: 'es' },
  { name: 'Sundanese', code: 'su' },
  { name: 'Swahili', code: 'sw' },
  { name: 'Swedish', code: 'sv' },
  { name: 'Tagalog', code: 'tl' },
  { name: 'Tajik', code: 'tg' },
  { name: 'Tamil', code: 'ta' },
  { name: 'Tatar', code: 'tt' },
  { name: 'Telugu', code: 'te' },
  { name: 'Thai', code: 'th' },
  { name: 'Tibetan', code: 'bo' },
  { name: 'Turkish', code: 'tr' },
  { name: 'Turkmen', code: 'tk' },
  { name: 'Ukrainian', code: 'uk' },
  { name: 'Urdu', code: 'ur' },
  { name: 'Uzbek', code: 'uz' },
  { name: 'Vietnamese', code: 'vi' },
  { name: 'Welsh', code: 'cy' },
  { name: 'Yiddish', code: 'yi' },
  { name: 'Yoruba', code: 'yo' }
]

export default function VoiceToText() {
  const [transcribedText, setTranscribedText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [detectedLanguage, setDetectedLanguage] = useState('')
  const [targetLanguage, setTargetLanguage] = useState('en')
  const [isListening, setIsListening] = useState(false)
  const [isTranslating, setIsTranslating] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const [browserSupported, setBrowserSupported] = useState(true)

  useEffect(() => {
    // Check if browser supports Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setBrowserSupported(false)
      return
    }

    const recognitionInstance = new SpeechRecognition()
    recognitionInstance.continuous = false
    recognitionInstance.interimResults = false
    recognitionInstance.maxAlternatives = 1

    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      const confidence = event.results[0][0].confidence

      // Extract language code from recognition lang (e.g., "en-US" -> "en")
      const detectedLang = (recognitionInstance.lang || 'en').split('-')[0]

      setTranscribedText(transcript)
      setDetectedLanguage(detectedLang)

      console.log('Transcribed:', transcript)
      console.log('Detected language:', detectedLang)
      console.log('Target language:', targetLanguage)

      // Auto-translate if target language is different
      if (detectedLang !== targetLanguage) {
        translateText(transcript, detectedLang, targetLanguage)
      }
    }

    recognitionInstance.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      setIsListening(false)

      if (event.error === 'no-speech') {
        alert('No speech detected. Please try again.')
      } else if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please allow microphone access.')
      } else {
        alert(`Error: ${event.error}`)
      }
    }

    recognitionInstance.onend = () => {
      setIsListening(false)
    }

    setRecognition(recognitionInstance)
  }, [targetLanguage])

  const startListening = () => {
    if (!recognition) {
      alert('Speech recognition not supported in this browser. Please use Chrome, Edge, or Safari.')
      return
    }

    try {
      // Set language for recognition (use English by default for better accuracy)
      recognition.lang = 'en-US'
      recognition.start()
      setIsListening(true)
    } catch (error) {
      console.error('Error starting recognition:', error)
      alert('Error starting speech recognition. Please try again.')
    }
  }

  const stopListening = () => {
    if (recognition) {
      recognition.stop()
      setIsListening(false)
    }
  }

  const translateText = async (text, sourceLang, targetLang) => {
    if (!text || text.trim() === '') {
      console.log('No text to translate')
      return
    }

    console.log('Translating:', { text, sourceLang, targetLang })
    setIsTranslating(true)

    try {
      const response = await fetch(`${API_URL}/api/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: text,
          source_lang: sourceLang || 'auto',
          target_lang: targetLang
        }),
      })

      if (!response.ok) {
        throw new Error(`Translation failed: ${response.status}`)
      }

      const data = await response.json()
      console.log('Translation response:', data)

      if (data.translated_text) {
        setTranslatedText(data.translated_text)
      } else {
        console.error('No translated text in response')
        alert('Translation failed - no text returned')
      }
    } catch (error) {
      console.error('Error translating:', error)
      alert(`Translation failed: ${error.message}`)
    } finally {
      setIsTranslating(false)
    }
  }

  const handleTranslate = () => {
    if (transcribedText) {
      translateText(transcribedText, detectedLanguage || 'auto', targetLanguage)
    }
  }

  const getLanguageName = (code) => {
    const lang = LANGUAGES.find(l => l.code === code)
    return lang ? lang.name : code
  }

  if (!browserSupported) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          ⚠️ Browser Not Supported
        </h2>
        <p className="text-gray-700">
          Your browser doesn't support Web Speech API. Please use Chrome, Edge, or Safari for voice recognition.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
        🎤 Voice to Text (Browser-Based)
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Translate to:
        </label>
        <select
          value={targetLanguage}
          onChange={(e) => setTargetLanguage(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Original Text {detectedLanguage && `(${getLanguageName(detectedLanguage)})`}
        </label>
        <div className="h-32 bg-gray-50 rounded-lg p-4 overflow-y-auto border-2 border-gray-200">
          {transcribedText ? (
            <div>
              <p className="text-gray-800 whitespace-pre-wrap">{transcribedText}</p>
            </div>
          ) : (
            <p className="text-gray-400 text-center mt-8">
              🎙️ Click microphone to start speaking...
            </p>
          )}
        </div>
      </div>

      {translatedText && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Translated Text ({getLanguageName(targetLanguage)})
          </label>
          <div className="h-32 bg-green-50 rounded-lg p-4 overflow-y-auto border-2 border-green-200">
            <p className="text-gray-800 whitespace-pre-wrap">{translatedText}</p>
          </div>
        </div>
      )}

      <div className="flex justify-center gap-4">
        <button
          onClick={isListening ? stopListening : startListening}
          disabled={isTranslating}
          className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all ${isListening
              ? 'bg-red-500 hover:bg-red-600 animate-pulse'
              : 'bg-indigo-500 hover:bg-indigo-600'
            } text-white disabled:opacity-50 shadow-lg`}
        >
          {isListening ? '⏹️' : '🎤'}
        </button>

        {transcribedText && (
          <>
            <button
              onClick={handleTranslate}
              disabled={isTranslating}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg disabled:opacity-50"
            >
              {isTranslating ? '⏳ Translating...' : '🌍 Translate'}
            </button>
            <button
              onClick={() => {
                setTranscribedText('')
                setTranslatedText('')
                setDetectedLanguage('')
              }}
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
            >
              Clear
            </button>
          </>
        )}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-gray-600">
          🎯 <strong>Powered by Web Speech API</strong> - Real-time browser-based speech recognition. Works best in Chrome, Edge, and Safari. Supports multiple languages with instant transcription!
        </p>
      </div>
    </div>
  )
}
