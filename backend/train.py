import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib
import os

print("Generating dummy dataset for initial training (5,000 rows)...")

# Generate 5,000 rows.
# label: 0 (Fake), 1 (Real)
np.random.seed(42)

def generate_fake_text():
    words = ["shocking", "secret", "exposed", "government", "aliens", "hoax", "scandal", "truth", "unbelievable", "urgent", "breaking", "news"]
    return " ".join(np.random.choice(words, size=np.random.randint(5, 20)))

def generate_real_text():
    words = ["the", "president", "announced", "policy", "changes", "economy", "growth", "global", "market", "technology", "advancements", "science"]
    return " ".join(np.random.choice(words, size=np.random.randint(10, 30)))

data = []
for _ in range(2500):
    data.append({"title": "Fake Title", "text": generate_fake_text(), "label": 0})
for _ in range(2500):
    data.append({"title": "Real Title", "text": generate_real_text(), "label": 1})

df = pd.DataFrame(data)

print("Vectorizing text data using TF-IDF...")
# We use the 'text' column for training
X = df['text']
y = df['label']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

vectorizer = TfidfVectorizer(max_features=5000)
X_train_vec = vectorizer.fit_transform(X_train)
X_test_vec = vectorizer.transform(X_test)

print("Training LogisticRegression model...")
# LogisticRegression natively outputs probability scores natively which is perfect for our gauge chart
model = LogisticRegression(max_iter=1000)
model.fit(X_train_vec, y_train)

# Test accuracy
y_pred = model.predict(X_test_vec)
print(f"Model Accuracy on Dummy Data: {accuracy_score(y_test, y_pred):.2f}")

print("Saving model and vectorizer...")
joblib.dump(model, 'model.joblib')
joblib.dump(vectorizer, 'vectorizer.joblib')

print("Training complete! Saved model.joblib and vectorizer.joblib.")
