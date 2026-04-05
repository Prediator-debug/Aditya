import nltk
from nltk.corpus import stopwords
import re

# We will download stopwords when the app starts if they don't exist
try:
    nltk.download('stopwords', quiet=True)
    STOPWORDS = set(stopwords.words('english'))
except Exception:
    # Fallback to an empty set if NLTK fails to download for some reason
    STOPWORDS = set()

# A lexicon of highly emotional or sensationalist keywords commonly found in fake news
SENSATIONALIST_KEYWORDS = {
    "urgent", "shocking", "unbelievable", "breaking", "secret",
    "hoax", "conspiracy", "scandal", "exposed", "truth", "bombshell",
    "miracle", "cure", "banned", "illegal", "hidden", "must read",
    "you won't believe", "mind-blowing", "devastating", "panic",
    "terrifying", "warning", "insane", "massive", "alert"
}

def extract_suspicious_words(text):
    """
    Identifies 'suspicious' words from the text using an NLTK-based stop-word 
    filter and a predefined lexicon of sensationalist keywords.
    """
    
    # Tokenize words using simple regex
    words = re.findall(r'\b\w+\b', text.lower())
    
    suspicious_found = set()
    
    for word in words:
        if word in STOPWORDS:
            continue
            
        if word in SENSATIONALIST_KEYWORDS:
            suspicious_found.add(word)
            
    # Also check for multi-word phrases (e.g. "you won't believe")
    # A simple substring check for multi-word phrases
    for phrase in SENSATIONALIST_KEYWORDS:
        if " " in phrase and phrase in text.lower():
            suspicious_found.add(phrase)
            
    return list(suspicious_found)
