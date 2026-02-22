function Login() {
  return (
    <div className="form-container">
      <h2>Sign In</h2>

      <input type="email" placeholder="Enter Email" />
      <input type="password" placeholder="Enter Password" />

      <button className="form-btn">Login</button>
    </div>
  );
}

export default Login;