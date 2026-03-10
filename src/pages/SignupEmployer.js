import React from "react";
import { useNavigate } from "react-router-dom";

function SignupEmployer() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Employer Signup</h2>
        <p>Create your company account</p>

        <form style={styles.form}>
          <input type="text" placeholder="Company Name" required />
          <input type="email" placeholder="Company Email" required />
          <input type="password" placeholder="Password" required />
          <button
            type="submit"
            style={{ ...styles.button, backgroundColor: "#007bff" }}
          >
            Sign Up
          </button>
        </form>

        <p
          style={styles.link}
          onClick={() => navigate("/employer-login")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f9"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "20px"
  },
  button: {
    padding: "10px",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  link: {
    marginTop: "15px",
    color: "#007bff",
    cursor: "pointer"
  }
};

export default SignupEmployer;