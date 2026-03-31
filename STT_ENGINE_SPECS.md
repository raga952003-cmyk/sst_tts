# 🎤 VoxaAI STT Engine - Technical Specifications

## Overview
Whisper-based Speech-to-Text service with multilingual support and automatic language detection.

## Core Technology
- **Model**: OpenAI Whisper (base model)
- **Languages**: 99 languages supported
- **Accuracy**: High accuracy with background noise handling
- **Indian Languages**: Excellent support for Hindi, Tamil, Telugu, Bengali, Marathi, Kannada, Malayalam, Gujarati, Punjabi, Urdu, Assamese, Sanskrit

## API Endpoint

### POST /api/stt
Convert speech to text with automatic language detection

**Input:**
- Audio file (WAV, MP3, WebM, etc.)
- Max size: 10MB
- Multipart form data

**Output:**
```json
{
  "text": "Transcribed text content",
  "language": "en",
  "confidence": 0.95
}
```

**Supported Languages (99):**
English, Chinese, German, Spanish, Russian, Korean, French, Japanese, Portuguese, Turkish, Polish, Catalan, Dutch, Arabic, Swedish, Italian, Indonesian, Hindi, Finnish, Vietnamese, Hebrew, Ukrainian, Greek, Malay, Czech, Romanian, Danish, Hungarian, Tamil, Norwegian, Thai, Urdu, Croatian, Bulgarian, Lithuanian, Latin, Maori, Malayalam, Welsh, Slovak, Telugu, Persian, Latvian, Bengali, Serbian, Azerbaijani, Slovenian, Kannada, Estonian, Macedonian, Breton, Basque, Icelandic, Armenian, Nepali, Mongolian, Bosnian, Kazakh, Albanian, Swahili, Galician, Marathi, Punjabi, Sinhala, Khmer, Shona, Yoruba, Somali, Afrikaans, Occitan, Georgian, Belarusian, Tajik, Sindhi, Gujarati, Amharic, Yiddish, Lao, Uzbek, Faroese, Haitian Creole, Pashto, Turkmen, Norwegian Nynorsk, Maltese, Sanskrit, Luxembourgish, Burmese, Tibetan, Tagalog, Malagasy, Assamese, Tatar, Hawaiian, Lingala, Hausa, Bashkir, Javanese, Sundanese

## Features

### 1. Automatic Language Detection
- No need to specify input language
- Returns detected language code
- Confidence score included

### 2. Real-Time Processing
- Near real-time transcription
- Optimized for low latency
- Lazy model loading for performance

### 3. Error Handling
- File size validation
- Graceful error messages
- Temporary file cleanup

### 4. Multilingual Support
- 99 languages supported
- Handles code-switching
- Excellent with accents

## Performance

- **Model Size**: Base (74M parameters)
- **Loading Time**: ~2-3 seconds (first request)
- **Transcription Speed**: ~1-2x real-time
- **Memory Usage**: ~1GB RAM

## Model Options

You can change the model size in `backend/services/stt.py`:

```python
MODEL_SIZE = "base"  # Options: tiny, base, small, medium, large
```

| Model  | Parameters | Speed | Accuracy |
|--------|-----------|-------|----------|
| tiny   | 39M       | Fast  | Good     |
| base   | 74M       | Fast  | Better   |
| small  | 244M      | Medium| Great    |
| medium | 769M      | Slow  | Excellent|
| large  | 1550M     | Slowest| Best    |

## Integration Example

```javascript
// Frontend
const formData = new FormData()
formData.append('audio', audioBlob)

const response = await fetch('http://localhost:8000/api/stt', {
  method: 'POST',
  body: formData,
})

const { text, language, confidence } = await response.json()
console.log(`Detected ${language}: ${text}`)
```

## Requirements

- Python 3.8+
- ffmpeg (for audio processing)
- 1GB+ RAM
- CPU or GPU (GPU recommended for faster processing)

## Advantages

✅ High accuracy across languages
✅ Automatic language detection
✅ Handles background noise
✅ No API rate limits (runs locally)
✅ Privacy-friendly (no cloud processing)
✅ Excellent with Indian accents
✅ Free and open-source

## Use Cases

- Voice chatbots
- Customer support automation
- EdTech platforms
- Voice assistants
- Meeting transcription
- Accessibility tools
