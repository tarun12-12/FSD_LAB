import React, { useState } from 'react';

const RegistrationForm = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', dob: '', gender: '', course: '', department: ''
  });

  const [popup, setPopup] = useState({ message: '', show: false, type: 'error' });

  const triggerPopup = (msg, type = 'error') => {
    setPopup({ message: msg, show: true, type });
    setTimeout(() => setPopup({ ...popup, show: false }), 3000);
  };

  const validate = () => {
    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!formData.name.trim()) { triggerPopup("Name is required!"); return false; }
    if (!mobileRegex.test(formData.mobile)) { triggerPopup("Enter a valid 10-digit Mobile number and start with 6-9!"); return false; }
    if (!emailRegex.test(formData.email)) { triggerPopup("Invalid Email format!"); return false; }
    if (!formData.dob) { triggerPopup("Date of Birth is required!"); return false; }
    if (!formData.gender) { triggerPopup("Please select a Gender!"); return false; }
    if (!formData.course) { triggerPopup("Please select a Programee!"); return false; }
    if (!formData.department) { triggerPopup("Please select a Department!"); return false; }

    return true;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {x
      onRegister(formData);
      triggerPopup("Registration Successful!", "success");
      setFormData({ name: '', mobile: '', email: '', dob: '', gender: '', course: '', department: '' });
    }
  };

  return (
    <>
      <div className={`snackbar ${popup.show ? 'show' : ''} ${popup.type}`}>
        {popup.message}
      </div>

      <div className="registration-card">
        <h2>Student Registration</h2>
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <div className="form-group"><input name="name" placeholder="Enter the Name" value={formData.name} onChange={handleChange} /></div>
          <label>Mobile.No:</label>
          <div className="form-group"><input name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} /></div>
          <label>Email:</label>
          <div className="form-group"><input name="email" placeholder="Enter the Email" value={formData.email} onChange={handleChange} /></div>
          <label>Date of Birth:</label>
          <div className="form-group"><input name="dob" type="date" value={formData.dob} onChange={handleChange} /></div>
          
          <div className="form-group gender-group">
          <label>Gender:</label>
          <label><input type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} />Male</label>
          <label><input type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} />Female</label>
      </div>

          <div className="form-group">
            <select name="course" value={formData.course} onChange={handleChange}>
              <option value="">Select Programee</option>
              <option value="B.E.">Bachelor of Engineering (B.E.)</option>
              <option value="B.Tech">Bachelor of Technology (B.Tech)</option>
              {/* <option value="BCA">Bachelor of Computer Applications (BCA)</option>
              <option value="MCA">Master of Computer Applications (MCA)</option>
              <option value="M.Tech">Master of Technology (M.Tech)</option> */}
            </select>
          </div>

          <div className="form-group">
            <select name="department" value={formData.department} onChange={handleChange}>
              <option value="">Select Department</option>
              <option value="CSE">Computer Science & Engineering</option>
              <option value="IT">Information Technology</option>
              <option value="CSD">Computer Science and Design</option>
              <option value="AIDS">Artificial Intelligence & Data Science</option>
              <option value="ECE">Electronics & Communication</option>
              <option value="MECH">Mechanical Engineering</option>
              <option value="CIVIL">Civil Engineering</option>
              <option value="EIE">Electronics and Instrumentation Engineering</option>
            </select>
          </div>

          <button type="submit" className="btn-register">Register</button>
        </form>
      </div>
    </>
  );
};

export default RegistrationForm;