from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    text: str
    language: str = "en"

class TranslateRequest(BaseModel):
    text: str
    source_lang: str = "auto"
    target_lang: str = "en"

@app.post("/api/stt")
async def speech_to_text(audio: UploadFile = File(...)):
    """
    Convert speech to text using Whisper
    
    Supports:
    - 100+ languages with automatic detection
    - WAV, MP3, WebM, and other audio formats
    - Max file size: 10MB
    
    Returns:
        {
            "text": "Transcribed text",
            "language": "en",
            "confidence": 0.95
        }
    """
    from services.stt import transcribe_audio
    audio_bytes = await audio.read()
    result = transcribe_audio(audio_bytes)
    return result

@app.post("/api/chat")
async def chat(request: ChatRequest):
    """Get AI response using Llama"""
    from services.llm import get_response
    response = get_response(request.text, request.language)
    return {"response": response}

@app.post("/api/tts")
async def text_to_speech(request: ChatRequest):
    """Convert text to speech"""
    from services.tts import synthesize_speech
    audio_bytes = synthesize_speech(request.text, request.language)
    return StreamingResponse(io.BytesIO(audio_bytes), media_type="audio/mpeg")

@app.post("/api/translate")
async def translate(request: TranslateRequest):
    """Translate text between languages"""
    from services.translation import translate_text
    translated = translate_text(request.text, request.source_lang, request.target_lang)
    return {"translated_text": translated}

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/api/languages")
async def get_languages():
    """Get list of supported languages for STT"""
    from services.stt import get_supported_languages
    languages = get_supported_languages()
    return {"languages": languages, "count": len(languages)}
