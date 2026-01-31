import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [view, setView] = useState('dashboard');

  return (
    <div className="App">
      <Navbar setView={setView} />
      <div className="container">
        {view === 'dashboard' && <Dashboard />}
        {view === 'add_student' && <StudentForm setView={setView} />}
        {view === 'students' && <StudentList />}
      </div>
    </div>
  );
}

export default App;
