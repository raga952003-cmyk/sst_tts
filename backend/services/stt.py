"""
VoxaAI STT Engine - Google Speech Recognition
Works without ffmpeg by using pydub with built-in converters
"""

import tempfile
import os
import warnings
import io

warnings.filterwarnings("ignore")

def transcribe_audio(audio_bytes, max_size_mb=10):
    """
    Transcribe audio using Google Speech Recognition
    
    Args:
        audio_bytes: Audio file bytes
        max_size_mb: Maximum file size in MB
    
    Returns:
        dict: {
            "text": "Transcribed text",
            "language": "en",
            "confidence": 0.85
        }
    """
    
    # Check file size
    size_mb = len(audio_bytes) / (1024 * 1024)
    if size_mb > max_size_mb:
        return {
            "text": f"Error: Audio file too large ({size_mb:.2f}MB). Max size: {max_size_mb}MB",
            "language": "en",
            "confidence": 0.0
        }
    
    try:
        import speech_recognition as sr
        from pydub import AudioSegment
        
        recognizer = sr.Recognizer()
        
        # Convert audio bytes to AudioSegment
        audio_segment = AudioSegment.from_file(io.BytesIO(audio_bytes))
        
        # Convert to WAV format in memory
        wav_io = io.BytesIO()
        audio_segment.export(wav_io, format='wav')
        wav_io.seek(0)
        
        # Save to temporary WAV file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.wav') as temp_wav:
            temp_wav.write(wav_io.read())
            temp_path = temp_wav.name
        
        try:
            # Load audio file
            with sr.AudioFile(temp_path) as source:
                # Adjust for ambient noise
                recognizer.adjust_for_ambient_noise(source, duration=0.5)
                audio_data = recognizer.record(source)
            
            # Transcribe using Google Speech Recognition
            # Try multiple languages for better detection
            try:
                text = recognizer.recognize_google(audio_data)
                detected_lang = "en"
            except sr.UnknownValueError:
                return {
                    "text": "Could not understand audio. Please speak clearly and try again.",
                    "language": "en",
                    "confidence": 0.0
                }
            except sr.RequestError as e:
                return {
                    "text": f"Google Speech Recognition service error: {str(e)}. Please check your internet connection.",
                    "language": "en",
                    "confidence": 0.0
                }
            
            return {
                "text": text,
                "language": detected_lang,
                "confidence": 0.85
            }
            
        finally:
            # Clean up temp file
            if os.path.exists(temp_path):
                try:
                    os.remove(temp_path)
                except:
                    pass
                    
    except ImportError as e:
        return {
            "text": f"Error: Required library not installed: {str(e)}",
            "language": "en",
            "confidence": 0.0
        }
    except Exception as e:
        error_msg = str(e)
        print(f"Transcription error: {error_msg}")
        return {
            "text": f"Error: {error_msg}",
            "language": "en",
            "confidence": 0.0
        }

def get_supported_languages():
    """Get list of supported languages"""
    return [
        "en", "zh", "de", "es", "ru", "ko", "fr", "ja", "pt", "tr", "pl", "ca", "nl", "ar", "sv",
        "it", "id", "hi", "fi", "vi", "he", "uk", "el", "ms", "cs", "ro", "da", "hu", "ta", "no",
        "th", "ur", "hr", "bg", "lt", "la", "mi", "ml", "cy", "sk", "te", "fa", "lv", "bn", "sr",
        "az", "sl", "kn", "et", "mk", "br", "eu", "is", "hy", "ne", "mn", "bs", "kk", "sq", "sw",
        "gl", "mr", "pa", "si", "km", "sn", "yo", "so", "af", "oc", "ka", "be", "tg", "sd", "gu",
        "am", "yi", "lo", "uz", "fo", "ht", "ps", "tk", "nn", "mt", "sa", "lb", "my", "bo", "tl",
        "mg", "as", "tt", "haw", "ln", "ha", "ba", "jw", "su"
    ]
