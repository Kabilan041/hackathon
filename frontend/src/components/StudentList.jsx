import React, { useEffect, useState } from 'react';

const StudentList = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/students')
            .then(res => res.json())
            .then(data => setStudents(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="card">
            <div className="card-header">Student Records</div>
            <div className="card-body">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Roll No</th>
                            <th>GPA (Pred)</th>
                            <th>Risk Level</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.roll_no}</td>
                                <td>{s.predicted_gpa ? s.predicted_gpa.toFixed(2) : '-'}</td>
                                <td>
                                    <span className={`badge bg-${s.risk_level === 'High Risk' ? 'danger' : s.risk_level === 'Medium Risk' ? 'warning' : 'success'}`}>
                                        {s.risk_level}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
