from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    roll_no = db.Column(db.String(20), unique=True, nullable=False)
    attendance = db.Column(db.Float, nullable=False)
    internal_marks = db.Column(db.Float, nullable=False)
    assignments = db.Column(db.Float, nullable=False)
    test_score = db.Column(db.Float, nullable=False)
    predicted_gpa = db.Column(db.Float)
    risk_level = db.Column(db.String(20))
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'roll_no': self.roll_no,
            'attendance': self.attendance,
            'internal_marks': self.internal_marks,
            'assignments': self.assignments,
            'test_score': self.test_score,
            'predicted_gpa': self.predicted_gpa,
            'risk_level': self.risk_level
        }
