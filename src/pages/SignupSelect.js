import React from "react";
import { useNavigate } from "react-router-dom";
import studentImg from "../assets/student.png";
import employerImg from "../assets/employer.png";
import adminImg from "../assets/admin.png";
import "./SignupSelect.css";

function SignupSelect() {
  const navigate = useNavigate();

  return (
    <div className="signup-page">
      
      {/* Top Logo */}
      <div className="top-bar">
        <h2>Hyperlocal Student Gig Marketplace</h2>
      </div>

      <div className="signup-content">
        <h1>Sign Up as...</h1>
        <p>Choose your role to create an account</p>

        <div className="card-container">

          {/* Student */}
          <div className="card">
            <div className="image-circle">
              <img src={studentImg} alt="Student" />
            </div>
            <h3>Student</h3>
            <button
              className="student-btn"
              onClick={() => navigate("/signup-student")}
            >
              Sign Up as Student
            </button>
          </div>

          {/* Employer */}
          <div className="card">
            <div className="image-circle">
              <img src={employerImg} alt="Employer" />
            </div>
            <h3>Employer</h3>
            <button
              className="employer-btn"
              onClick={() => navigate("/signup-employer")}
            >
              Sign Up as Employer
            </button>
          </div>

          {/* Admin */}
          <div className="card">
            <div className="image-circle">
              <img src={adminImg} alt="Admin" />
            </div>
            <h3>Admin</h3>
            <button
              className="admin-btn"
              onClick={() => navigate("/signup-admin")}
            >
              Sign Up as Admin
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SignupSelect;