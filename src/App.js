import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import LoginSelect from "./pages/LoginSelect";

// Login pages
import StudentLogin from "./pages/StudentLogin";
import EmployerLogin from "./pages/EmployerLogin";
import AdminLogin from "./pages/AdminLogin";

// Signup selection
import SignupSelect from "./pages/SignupSelect";

// Signup pages
import SignupStudent from "./pages/SignupStudent";
import SignupEmployer from "./pages/SignupEmployer";
import SignupAdmin from "./pages/SignupAdmin";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Login selection */}
        <Route path="/login" element={<LoginSelect />} />

        {/* Login routes */}
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/employer-login" element={<EmployerLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Signup selection */}
        <Route path="/signup" element={<SignupSelect />} />

        {/* Signup routes */}
        <Route path="/signup-student" element={<SignupStudent />} />
        <Route path="/signup-employer" element={<SignupEmployer />} />
        <Route path="/signup-admin" element={<SignupAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;