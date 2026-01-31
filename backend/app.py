from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, Student
from ml_engine import predict_performance, train_and_save_model
import os

app = Flask(__name__)
CORS(app)

# Database Config
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///students.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Initialize DB and Model
with app.app_context():
    db.create_all()
    if not os.path.exists('student_performance_model.pkl'):
        train_and_save_model()

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "academic-forecasting-tool"})

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    # data: {attendance, internal_marks, assignments, test_score}
    result = predict_performance(data)
    return jsonify(result)

@app.route('/students', methods=['POST'])
def add_student():
    data = request.json
    try:
        # Get prediction first
        pred_input = {
            'attendance': float(data['attendance']),
            'internal_marks': float(data['internal_marks']),
            'assignments': float(data['assignments']),
            'test_score': float(data['test_score'])
        }
        prediction = predict_performance(pred_input)
        
        new_student = Student(
            name=data['name'],
            roll_no=data['roll_no'],
            attendance=data['attendance'],
            internal_marks=data['internal_marks'],
            assignments=data['assignments'],
            test_score=data['test_score'],
            predicted_gpa=prediction['predicted_gpa'],
            risk_level=prediction['risk_level']
        )
        db.session.add(new_student)
        db.session.commit()
        
        return jsonify({
            "message": "Student added successfully", 
            "student_id": new_student.id,
            "prediction": prediction
        }), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/students', methods=['GET'])
def get_students():
    students = Student.query.all()
    return jsonify([s.to_dict() for s in students])

@app.route('/dashboard/stats', methods=['GET'])
def get_stats():
    total_students = Student.query.count()
    low_risk = Student.query.filter_by(risk_level='Low Risk').count()
    medium_risk = Student.query.filter_by(risk_level='Medium Risk').count()
    high_risk = Student.query.filter_by(risk_level='High Risk').count()
    
    return jsonify({
        'total_students': total_students,
        'risk_distribution': {
            'low': low_risk,
            'medium': medium_risk,
            'high': high_risk
        }
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
