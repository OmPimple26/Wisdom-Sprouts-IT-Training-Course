import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "admin123") {
      onLogin();
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2><span>|</span> CRUD OPERATIONS</h2>

        <h3>SIGN IN</h3>
        <p>Enter your credentials to access your account</p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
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

          <button type="submit">SIGN IN</button>
        </form>

        <div className="forgot-password">
          Forgot your password?{" "}
          <span onClick={() => alert("Contact your administrator to reset your password.")}>
            Reset Password
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;