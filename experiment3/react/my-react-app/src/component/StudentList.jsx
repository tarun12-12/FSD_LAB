import React from 'react';

const StudentList = ({ students }) => {
  return (
    <div className="student-list-container">
      <h3>Registered Student Details</h3>
      <div className="student-grid">
        {students.map((student) => (
          <div key={student.id} className="detail-card">
            <span className="status-badge">REGISTERED</span>
            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Mobile:</strong> {student.mobile}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>DOB:</strong> {student.dob}</p>
            <p><strong>Course:</strong> {student.course}</p>
            <p><strong>Department:</strong> {student.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;