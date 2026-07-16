async def get_ai_response(message: str, history: list, profile_context: dict = None, lang: str = 'en'):
    # Profile context extraction
    name = profile_context.get('full_name', 'Citizen')
    income = profile_context.get('income_annual', 'not specified')
    
    # Language Context for Gnani.ai / Gemini
    lang_prompt = {
        'en': "Respond in English. Be professional.",
        'hi': "Respond in Hindi (using Devanagari script). Use simple and warm language.",
        'ta': "Respond in Tamil. Be respectful and clear."
    }

    SYSTEM_PROMPT = f"""
    You are Bharat Saksham AI. You are talking to {name}. 
    User Profile: Income=₹{income}.
    {lang_prompt.get(lang, 'en')}
    
    Mention: "Integrated via Gnani.ai for {lang} support."
    """
    
    # ... rest of the genai logic