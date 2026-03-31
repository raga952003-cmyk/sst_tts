from deep_translator import GoogleTranslator

LANGUAGE_CODES = {
    "English": "en",
    "Hindi": "hi",
    "Tamil": "ta",
    "Telugu": "te",
    "Bengali": "bn",
    "Marathi": "mr",
    "Kannada": "kn",
    "Malayalam": "ml",
    "Gujarati": "gu",
    "Punjabi": "pa",
    "Urdu": "ur",
    "Spanish": "es",
    "French": "fr",
    "German": "de",
    "Chinese": "zh-CN",
    "Japanese": "ja",
    "Korean": "ko",
    "Arabic": "ar"
}

def translate_text(text, source_lang="auto", target_lang="en"):
    """Translate text from source language to target language"""
    try:
        # Normalize language codes
        source_lang = source_lang.split('-')[0] if source_lang else 'auto'
        target_lang = target_lang.split('-')[0] if target_lang else 'en'
        
        # Handle special cases
        if source_lang == 'zh':
            source_lang = 'zh-CN'
        if target_lang == 'zh':
            target_lang = 'zh-CN'
        
        print(f"Translating from {source_lang} to {target_lang}: {text[:50]}...")
        
        translator = GoogleTranslator(source=source_lang, target=target_lang)
        translated = translator.translate(text)
        
        print(f"Translation result: {translated[:50]}...")
        return translated
    except Exception as e:
        print(f"Translation error: {e}")
        # Return original text if translation fails
        return text
