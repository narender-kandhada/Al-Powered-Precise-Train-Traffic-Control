from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import joblib
import pandas as pd
import csv

app = Flask(__name__)
CORS(app)

# Configure MySQL connection URI
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:Tinku%401840@localhost/rail_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 31536000
db = SQLAlchemy(app)

# Load ML model
try:
    clf = joblib.load('model.joblib')
except Exception as e:
    print("Failed to load ML model:", e)
    clf = None

# User model for login/signup
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)

# API: Signup
@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'status': 'Username already exists'}), 409
    user = User(username=data['username'], password=data['password'])
    db.session.add(user)
    db.session.commit()
    return jsonify({'status': 'Signup successful'}), 201

# API: Login (simple authentication, not secure for production)
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data['username'], password=data['password']).first()
    if user:
        return jsonify({'status': 'Login successful'}), 200
    return jsonify({'status': 'Invalid credentials'}), 401

# API: Dashboard data
@app.route('/dashboard', methods=['GET'])
def dashboard():
    return jsonify({
        'trainCount': 10,
        'delays': 2,
        'throughput': 96
    })

# API: Alerts
@app.route('/alerts', methods=['GET'])
def alerts():
    return jsonify([
        {'message': 'Delay at Kolkata station', 'time': '11:45'},
        {'message': 'Track maintenance between Delhi and Agra', 'time': '12:00'}
    ])

# New API: Recommendation using ML model
@app.route('/recommendation', methods=['POST'])
def recommendation():
    if not clf:
        return jsonify({'error': 'ML model not loaded'}), 500
    req = request.get_json()

    # Validate required fields
    required_features = ['Distance', 'ScheduledDeparture', 'ScheduledArrival']
    for feat in required_features:
        if feat not in req:
            return jsonify({'error': f'Missing feature: {feat}'}), 400

    features = pd.DataFrame([{
        'Distance': req['Distance'],
        'ScheduledDeparture': req['ScheduledDeparture'],
        'ScheduledArrival': req['ScheduledArrival']
    }])
    prediction = clf.predict(features)[0]
    return jsonify({'delay_prediction': int(prediction)})

# API: Train data from CSV
@app.route('/train_data', methods=['GET'])
def train_data():
    trains = []
    with open('train_details.csv', newline='') as csvfile:
        reader = csv.DictReader(csvfile)
        for row in reader:
            trains.append(row)
    return jsonify(trains)

@app.route('/status')
def status():
    return {'status': 'ok'}

@app.after_request
def add_header(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    return response

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
