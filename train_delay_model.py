import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset CSV (replace with your actual file path)
data = pd.read_csv('train-delay-dataset.csv')

# Select example features and target
X = data[['Distance', 'ScheduledDeparture', 'ScheduledArrival']]  # Use appropriate column names
y = data['Delayed']  # Binary: 1 = delayed, 0 = on-time

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
clf = RandomForestClassifier()
clf.fit(X_train, y_train)

# Save model for later use in Flask app
joblib.dump(clf, 'model.joblib')

print("Model trained and saved as model.joblib")
