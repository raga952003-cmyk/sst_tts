from gtts import gTTS
import io

def synthesize_speech(text, language="en"):
    """Convert text to speech using Google TTS"""
    try:
        # Create TTS object
        tts = gTTS(text=text, lang=language, slow=False)
        
        # Save to bytes buffer
        buffer = io.BytesIO()
        tts.write_to_fp(buffer)
        buffer.seek(0)
        
        return buffer.read()
    except Exception as e:
        print(f"TTS Error: {e}")
        # Return empty audio if error
        return b''
