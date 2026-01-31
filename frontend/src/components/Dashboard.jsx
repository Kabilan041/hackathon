import React, { useEffect, useState } from 'react';

const Dashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/dashboard/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err));
    }, []);

    if (!stats) return <div className="text-center mt-5">Loading Stats...</div>;

    return (
        <div className="row">
            <div className="col-md-3 mb-3">
                <div className="card text-white bg-info h-100">
                    <div className="card-header">Total Students</div>
                    <div className="card-body">
                        <h1 className="card-title">{stats.total_students}</h1>
                    </div>
                </div>
            </div>
            <div className="col-md-3 mb-3">
                <div className="card text-white bg-success h-100">
                    <div className="card-header">Low Risk</div>
                    <div className="card-body">
                        <h1 className="card-title">{stats.risk_distribution.low}</h1>
                    </div>
                </div>
            </div>
            <div className="col-md-3 mb-3">
                <div className="card text-white bg-warning h-100">
                    <div className="card-header">Medium Risk</div>
                    <div className="card-body">
                        <h1 className="card-title">{stats.risk_distribution.medium}</h1>
                    </div>
                </div>
            </div>
            <div className="col-md-3 mb-3">
                <div className="card text-white bg-danger h-100">
                    <div className="card-header">High Risk</div>
                    <div className="card-body">
                        <h1 className="card-title">{stats.risk_distribution.high}</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
