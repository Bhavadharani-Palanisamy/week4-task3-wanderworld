import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("Login successful! Welcome to WanderWorld.");

    const redirectPath = location.state?.from || "/dashboard";

    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">✈️</div>

        <h1>Welcome Back!</h1>

        <p>Login to continue your travel journey.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-submit">
            Login →
          </button>
        </form>

        <p className="login-note">
          Demo login: Enter any valid email and password.
        </p>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;