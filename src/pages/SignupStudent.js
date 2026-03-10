import React from "react";
import { useNavigate } from "react-router-dom";

function SignupStudent() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Student Signup</h2>
        <form style={styles.form}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Student Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" style={{...styles.button, background:"#28a745"}}>
            Sign Up
          </button>
        </form>

        <p onClick={() => navigate("/student-login")} style={styles.link}>
          Already have account? Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { height:"100vh", display:"flex", justifyContent:"center", alignItems:"center", background:"#f4f6f9" },
  card: { background:"white", padding:"40px", borderRadius:"10px", width:"350px", textAlign:"center", boxShadow:"0 4px 10px rgba(0,0,0,0.1)" },
  form: { display:"flex", flexDirection:"column", gap:"15px", marginTop:"20px" },
  button: { padding:"10px", color:"white", border:"none", borderRadius:"5px", cursor:"pointer" },
  link: { marginTop:"15px", color:"#007bff", cursor:"pointer" }
};

export default SignupStudent;