import React from 'react';

const Navbar = ({ setView }) => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
            <div className="container">
                <a className="navbar-brand" href="#" onClick={() => setView('dashboard')}>Academic Forecaster</a>
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <button className="btn btn-link nav-link" onClick={() => setView('dashboard')}>Dashboard</button>
                        </li>
                        <li className="nav-item">
                            <button className="btn btn-link nav-link" onClick={() => setView('add_student')}>Add Student</button>
                        </li>
                        <li className="nav-item">
                            <button className="btn btn-link nav-link" onClick={() => setView('students')}>Student List</button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
