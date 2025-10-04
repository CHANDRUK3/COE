from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib
import os
import json
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Global variables for model and scaler
model = None
scaler = None
feature_columns = None

def generate_mock_training_data(n_samples=1000):
    """
    Generate mock training data for the disease outbreak prediction model.
    This simulates real-world data patterns for rural health monitoring.
    """
    np.random.seed(42)
    
    data = []
    
    for _ in range(n_samples):
        # Weather features
        temperature = np.random.normal(28, 8)  # Average 28°C with variation
        humidity = np.random.normal(65, 15)    # Average 65% humidity
        rainfall = np.random.exponential(5)    # Exponential distribution for rainfall
        
        # Mobility features
        population_density = np.random.uniform(50, 500)  # People per km²
        travel_frequency = np.random.uniform(1, 10)      # Travel events per week
        
        # Health facility features
        facility_count = np.random.poisson(3)  # Number of health facilities
        bed_availability = np.random.uniform(20, 100)   # Bed availability percentage
        
        # Disease history features
        recent_cases = np.random.poisson(2)    # Recent disease cases
        case_trend = np.random.normal(0, 1)    # Trend in cases (can be negative)
        
        # Calculate risk factors
        risk_factors = []
        
        # Weather risk factors
        if rainfall > 20:
            risk_factors.append(2)  # High rainfall increases risk
        elif rainfall > 10:
            risk_factors.append(1)  # Moderate rainfall
        else:
            risk_factors.append(0)  # Low rainfall
            
        if humidity > 70:
            risk_factors.append(1)  # High humidity increases risk
        else:
            risk_factors.append(0)
            
        if temperature > 30:
            risk_factors.append(1)  # High temperature increases risk
        else:
            risk_factors.append(0)
        
        # Mobility risk factors
        if population_density > 300:
            risk_factors.append(1)  # High density increases risk
        else:
            risk_factors.append(0)
            
        if travel_frequency > 5:
            risk_factors.append(1)  # High travel increases risk
        else:
            risk_factors.append(0)
        
        # Health facility risk factors
        if facility_count < 2:
            risk_factors.append(2)  # Low facility count increases risk
        elif facility_count < 4:
            risk_factors.append(1)
        else:
            risk_factors.append(0)
            
        if bed_availability < 50:
            risk_factors.append(1)  # Low bed availability increases risk
        else:
            risk_factors.append(0)
        
        # Disease history risk factors
        if recent_cases > 5:
            risk_factors.append(2)  # High recent cases increase risk
        elif recent_cases > 2:
            risk_factors.append(1)
        else:
            risk_factors.append(0)
            
        if case_trend > 0.5:
            risk_factors.append(1)  # Increasing trend increases risk
        else:
            risk_factors.append(0)
        
        # Calculate total risk score
        total_risk_score = sum(risk_factors)
        
        # Determine risk level based on score
        if total_risk_score >= 6:
            risk_level = 3  # High risk
        elif total_risk_score >= 3:
            risk_level = 2  # Medium risk
        else:
            risk_level = 1  # Low risk
        
        # Add some noise to make it more realistic
        if np.random.random() < 0.1:  # 10% chance of random risk level
            risk_level = np.random.choice([1, 2, 3])
        
        data.append({
            'temperature': temperature,
            'humidity': humidity,
            'rainfall': rainfall,
            'population_density': population_density,
            'travel_frequency': travel_frequency,
            'facility_count': facility_count,
            'bed_availability': bed_availability,
            'recent_cases': recent_cases,
            'case_trend': case_trend,
            'risk_level': risk_level
        })
    
    return pd.DataFrame(data)

def train_model():
    """
    Train the RandomForest model on mock data.
    In a real scenario, this would use historical disease outbreak data.
    """
    global model, scaler, feature_columns
    
    print("🔄 Generating mock training data...")
    df = generate_mock_training_data(2000)  # Generate 2000 samples
    
    # Define feature columns
    feature_columns = [
        'temperature', 'humidity', 'rainfall', 'population_density',
        'travel_frequency', 'facility_count', 'bed_availability',
        'recent_cases', 'case_trend'
    ]
    
    # Prepare features and target
    X = df[feature_columns]
    y = df['risk_level']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train RandomForest model
    print("🌲 Training RandomForest model...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        class_weight='balanced'
    )
    
    model.fit(X_train_scaled, y_train)
    
    # Calculate accuracy
    train_score = model.score(X_train_scaled, y_train)
    test_score = model.score(X_test_scaled, y_test)
    
    print(f"✅ Model training completed!")
    print(f"📊 Training accuracy: {train_score:.3f}")
    print(f"📊 Test accuracy: {test_score:.3f}")
    
    # Save model and scaler
    joblib.dump(model, 'disease_prediction_model.pkl')
    joblib.dump(scaler, 'feature_scaler.pkl')
    
    return model, scaler

def load_model():
    """
    Load the trained model and scaler from files.
    If files don't exist, train a new model.
    """
    global model, scaler, feature_columns
    
    try:
        if os.path.exists('disease_prediction_model.pkl') and os.path.exists('feature_scaler.pkl'):
            print("📁 Loading existing model...")
            model = joblib.load('disease_prediction_model.pkl')
            scaler = joblib.load('feature_scaler.pkl')
            feature_columns = [
                'temperature', 'humidity', 'rainfall', 'population_density',
                'travel_frequency', 'facility_count', 'bed_availability',
                'recent_cases', 'case_trend'
            ]
            print("✅ Model loaded successfully!")
        else:
            print("🆕 No existing model found, training new model...")
            model, scaler = train_model()
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        print("🆕 Training new model...")
        model, scaler = train_model()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Disease Prediction ML Service is running',
        'timestamp': datetime.now().isoformat(),
        'model_loaded': model is not None
    })

@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict disease outbreak risk based on input features.
    Expected input format:
    {
        "region": "string",
        "diseaseType": "string",
        "weather": {
            "temperature": float,
            "humidity": float,
            "rainfall": float,
            "avgTemperature": float,
            "avgHumidity": float,
            "avgRainfall": float
        },
        "health": {
            "recentCases": int,
            "caseTrend": float,
            "dataPoints": int
        },
        "mobility": {
            "populationDensity": float,
            "travelFrequency": float
        },
        "healthFacilities": {
            "facilityCount": int,
            "bedAvailability": float
        }
    }
    """
    try:
        if model is None or scaler is None:
            return jsonify({
                'error': 'Model not loaded',
                'message': 'Please wait for the model to be trained and loaded'
            }), 500
        
        # Get input data
        data = request.get_json()
        
        if not data:
            return jsonify({
                'error': 'No input data provided'
            }), 400
        
        # Extract features
        weather = data.get('weather', {})
        health = data.get('health', {})
        mobility = data.get('mobility', {})
        health_facilities = data.get('healthFacilities', {})
        
        # Prepare feature vector
        features = np.array([[
            weather.get('temperature', 25.0),
            weather.get('humidity', 60.0),
            weather.get('rainfall', 5.0),
            mobility.get('populationDensity', 200.0),
            mobility.get('travelFrequency', 3.0),
            health_facilities.get('facilityCount', 2),
            health_facilities.get('bedAvailability', 70.0),
            health.get('recentCases', 1),
            health.get('caseTrend', 0.0)
        ]])
        
        # Scale features
        features_scaled = scaler.transform(features)
        
        # Make prediction
        prediction = model.predict(features_scaled)[0]
        probabilities = model.predict_proba(features_scaled)[0]
        
        # Map prediction to risk level
        risk_mapping = {1: 'Low', 2: 'Medium', 3: 'High'}
        risk = risk_mapping.get(prediction, 'Low')
        
        # Get probability of high risk (class 3)
        high_risk_probability = probabilities[2] if len(probabilities) > 2 else 0.0
        
        # Calculate confidence based on probability distribution
        confidence = max(probabilities)
        
        # Generate recommendations based on risk level
        recommendations = generate_recommendations(risk, weather, health, mobility, health_facilities)
        
        response = {
            'risk': risk,
            'probability': float(high_risk_probability),
            'confidence': float(confidence),
            'region': data.get('region', 'Unknown'),
            'diseaseType': data.get('diseaseType', 'waterborne'),
            'features_used': {
                'temperature': float(weather.get('temperature', 25.0)),
                'humidity': float(weather.get('humidity', 60.0)),
                'rainfall': float(weather.get('rainfall', 5.0)),
                'populationDensity': float(mobility.get('populationDensity', 200.0)),
                'travelFrequency': float(mobility.get('travelFrequency', 3.0)),
                'facilityCount': int(health_facilities.get('facilityCount', 2)),
                'bedAvailability': float(health_facilities.get('bedAvailability', 70.0)),
                'recentCases': int(health.get('recentCases', 1)),
                'caseTrend': float(health.get('caseTrend', 0.0))
            },
            'recommendations': recommendations,
            'timestamp': datetime.now().isoformat()
        }
        
        return jsonify(response)
        
    except Exception as e:
        print(f"❌ Prediction error: {e}")
        return jsonify({
            'error': 'Prediction failed',
            'message': str(e)
        }), 500

def generate_recommendations(risk, weather, health, mobility, health_facilities):
    """Generate recommendations based on risk level and input features"""
    recommendations = []
    
    if risk == 'High':
        recommendations.extend([
            '🚨 IMMEDIATE ACTION REQUIRED - High outbreak risk detected',
            'Deploy emergency response teams immediately',
            'Increase surveillance and monitoring frequency',
            'Prepare isolation facilities and medical supplies',
            'Issue public health alerts and advisories'
        ])
    elif risk == 'Medium':
        recommendations.extend([
            '⚠️ Enhanced monitoring recommended',
            'Increase surveillance frequency',
            'Review and strengthen prevention measures',
            'Prepare for potential escalation',
            'Monitor weather conditions closely'
        ])
    else:
        recommendations.extend([
            '✅ Continue routine monitoring',
            'Maintain current prevention protocols',
            'Stay alert for any changes in conditions'
        ])
    
    # Weather-specific recommendations
    if weather.get('rainfall', 0) > 20:
        recommendations.append('💧 High rainfall detected - monitor water quality and drainage')
    elif weather.get('rainfall', 0) > 10:
        recommendations.append('🌧️ Moderate rainfall - check drainage systems')
    
    if weather.get('humidity', 0) > 70:
        recommendations.append('🌡️ High humidity - increase vector control measures')
    
    if weather.get('temperature', 0) > 30:
        recommendations.append('🔥 High temperature - ensure adequate hydration and cooling')
    
    # Health-specific recommendations
    if health.get('recentCases', 0) > 5:
        recommendations.append('📊 High recent case count - investigate potential sources')
    elif health.get('recentCases', 0) > 2:
        recommendations.append('📈 Moderate case count - monitor closely')
    
    if health.get('caseTrend', 0) > 0.5:
        recommendations.append('📈 Increasing case trend - prepare for potential outbreak')
    
    # Mobility-specific recommendations
    if mobility.get('populationDensity', 0) > 300:
        recommendations.append('👥 High population density - implement social distancing measures')
    
    if mobility.get('travelFrequency', 0) > 5:
        recommendations.append('🚗 High travel frequency - monitor for imported cases')
    
    # Health facility recommendations
    if health_facilities.get('facilityCount', 0) < 2:
        recommendations.append('🏥 Limited health facilities - prepare mobile medical units')
    
    if health_facilities.get('bedAvailability', 0) < 50:
        recommendations.append('🛏️ Low bed availability - prepare additional capacity')
    
    return recommendations

@app.route('/model-info', methods=['GET'])
def model_info():
    """Get information about the trained model"""
    if model is None:
        return jsonify({
            'error': 'Model not loaded'
        }), 500
    
    return jsonify({
        'model_type': 'RandomForestClassifier',
        'n_estimators': model.n_estimators,
        'max_depth': model.max_depth,
        'feature_columns': feature_columns,
        'classes': model.classes_.tolist(),
        'training_completed': True
    })

if __name__ == '__main__':
    print("🚀 Starting Disease Prediction ML Service...")
    print("🔄 Loading/ training model...")
    
    # Load or train model
    load_model()
    
    print("✅ ML Service ready!")
    print("🌐 Server starting on http://localhost:5001")
    print("📊 Health check: http://localhost:5001/health")
    print("🔮 Prediction endpoint: http://localhost:5001/predict")
    
    # Start Flask app
    app.run(host='0.0.0.0', port=5001, debug=True)
