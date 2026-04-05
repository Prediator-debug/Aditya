from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
from nlp_utils import extract_suspicious_words

app = Flask(__name__)
CORS(app) # Enable CORS for all routes so the React frontend can talk to us

# Load model and vectorizer at startup
model_path = 'model.joblib'
vectorizer_path = 'vectorizer.joblib'

if os.path.exists(model_path) and os.path.exists(vectorizer_path):
    model = joblib.load(model_path)
    vectorizer = joblib.load(vectorizer_path)
    print("Model and vectorizer loaded successfully.")
else:
    print("WARNING: model.joblib or vectorizer.joblib not found. Please run train.py first.")
    model = None
    vectorizer = None

@app.route('/predict', methods=['POST'])
def predict():
    if not model or not vectorizer:
        return jsonify({"error": "Model not loaded on server."}), 500
        
    data = request.json
    if not data or 'text' not in data:
        return jsonify({"error": "No text provided"}), 400
        
    article_text = data['text']
    
    # 1. Vectorize text
    vec_text = vectorizer.transform([article_text])
    
    # 2. Predict Proba
    # LogisticRegression returns [[prob_0, prob_1]] where 0=Fake, 1=Real
    probs = model.predict_proba(vec_text)[0]
    fake_prob = probs[0] # Probability of being Fake News
    
    prediction = "Fake" if fake_prob > 0.5 else "Real"
    
    # 3. NLP Feature - Detect suspicious words
    suspicious_words = extract_suspicious_words(article_text)
    
    return jsonify({
        "prediction": prediction,
        "score": float(fake_prob), # Returning score between 0.0 and 1.0 representing fakeness
        "suspicious_words": suspicious_words
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)
