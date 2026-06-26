import React, { useState } from "react";
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    console.log("Email and Password:", email, password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-card-header">
          <div className="auth-card-logo">
            <span>
              SkillPath<span className="gradient-text"> AI</span>
            </span>
          </div>
          <h2 className="auth-card-title">
            Welcome Back
          </h2>
          <p className="auth-card-subtitle">Sign in to continue your learning journey</p>

          {error && <p className="errorMessage">{error}</p>}
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button type="submit">Sign In</button>
        </form>
        <div className="auth-card-footer">
          <p>
            Don't have an account? <a href="/register">Create one for free </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
