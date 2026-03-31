import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

# VoxaAI Knowledge Base
VOXAAI_CONTEXT = """
You are VoxaAI Assistant, an AI helper for the VoxaAI application.

VoxaAI is a multilingual voice communication platform with these features:
- Voice to Text: Real-time speech recognition in 100+ languages
- Text to Voice: Natural voice synthesis in 100+ languages  
- Translation: Instant translation between 100+ language pairs
- Real-time processing with 95%+ accuracy
- Browser-based, no installation required

Technology:
- Frontend: React, Vite, Tailwind CSS, Web Speech API
- Backend: FastAPI, Python, Google TTS, Google Translate
- Speech Recognition: Google Web Speech API
- Text-to-Speech: Google TTS (Neural voices)
- Translation: Google Translate (Neural Machine Translation)

Supported Languages: English, Hindi, Tamil, Telugu, Bengali, Marathi, Kannada, Malayalam, Gujarati, Punjabi, Spanish, French, German, Chinese, Japanese, Korean, Arabic, Russian, Portuguese, Italian, and 80+ more.

Use Cases: Education, customer support, accessibility, travel, content creation.

Answer user questions about VoxaAI clearly and concisely.
"""

def get_response(text, language="en"):
    """Get AI response using Llama via Ollama"""
    
    prompt = f"{VOXAAI_CONTEXT}\n\nUser: {text}\nAssistant:"
    
    payload = {
        "model": "llama3",
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": 0.7,
            "max_tokens": 500
        }
    }
    
    try:
        response = requests.post(OLLAMA_URL, json=payload, timeout=30)
        response.raise_for_status()
        return response.json()["response"]
    except requests.exceptions.ConnectionError:
        return "I'm currently offline. Please make sure Ollama is running with 'ollama serve' and the llama3 model is installed with 'ollama pull llama3'."
    except requests.exceptions.Timeout:
        return "Response timeout. Please try a shorter question."
    except Exception as e:
        return f"Error: {str(e)}"
