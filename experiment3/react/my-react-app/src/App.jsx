import React, { useState } from 'react';
import RegistrationForm from './component/RegistrationForm.jsx';
import StudentList from './component/StudentList.jsx';
import './App.css';

const App = () => {
  const [students, setStudents] = useState([]);

  const handleRegister = (newStudent) => {
    // Adding the new student to the array with a unique ID
    setStudents((prevStudents) => [...prevStudents, { ...newStudent, id: Date.now() }]);
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <RegistrationForm onRegister={handleRegister} />
        
        {/* Only show the list if there are registered students */}
        {students.length > 0 && <StudentList students={students} />}
      </div>
    </div>
  );
};

export default App;