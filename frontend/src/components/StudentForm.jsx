import React, { useState } from 'react';

const StudentForm = ({ setView }) => {
    const [formData, setFormData] = useState({
        name: '',
        roll_no: '',
        attendance: '',
        internal_marks: '',
        assignments: '',
        test_score: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                setResult(data);
            } else {
                alert('Error: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Failed to submit');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">Add New Student & Predict Performance</div>
            <div className="card-body">
                {!result ? (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control" name="name" onChange={handleChange} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Roll No</label>
                            <input type="text" className="form-control" name="roll_no" onChange={handleChange} required />
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Attendance (%)</label>
                                <input type="number" className="form-control" name="attendance" onChange={handleChange} required min="0" max="100" />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Internal Marks (0-20)</label>
                                <input type="number" className="form-control" name="internal_marks" onChange={handleChange} required min="0" max="20" />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Assignments (0-10)</label>
                                <input type="number" className="form-control" name="assignments" onChange={handleChange} required min="0" max="10" />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Test Score (0-50)</label>
                                <input type="number" className="form-control" name="test_score" onChange={handleChange} required min="0" max="50" />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Analyzing...' : 'Predict & Save'}
                        </button>
                    </form>
                ) : (
                    <div className="text-center">
                        <h3>Prediction Result</h3>
                        <p>Predicted GPA: <strong>{result.prediction.predicted_gpa}</strong></p>
                        <h4 className={`text-${result.prediction.risk_level === 'High Risk' ? 'danger' : result.prediction.risk_level === 'Medium Risk' ? 'warning' : 'success'}`}>
                            {result.prediction.risk_level}
                        </h4>
                        <button className="btn btn-secondary mt-3" onClick={() => { setResult(null); setFormData({ name: '', roll_no: '', attendance: '', internal_marks: '', assignments: '', test_score: '' }); }}>
                            Add Another
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentForm;
