import React from "react";
import { useNavigate } from "react-router-dom";
import studentImg from "../assets/student.png";
import employerImg from "../assets/employer.png";
import adminImg from "../assets/admin.png";
import "./LoginSelect.css";

function LoginSelect() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      
      {/* Top Logo */}
      <div className="top-bar">
        <h2>Hyperlocal Student Gig Marketplace</h2>
      </div>

      <div className="login-content">
        <h1>Login as...</h1>
        <p>Who are you logging in as?</p>

        <div className="card-container">

          {/* Student */}
          <div className="card">
            <div className="image-circle">
              <img src={studentImg} alt="Student" />
            </div>
            <h3>Student</h3>
            <button
              className="student-btn"
              onClick={() => navigate("/student-login")}
            >
              Login as Student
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
              onClick={() => navigate("/employer-login")}
            >
              Login as Employer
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
              onClick={() => navigate("/admin-login")}
            >
              Login as Admin
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LoginSelect;