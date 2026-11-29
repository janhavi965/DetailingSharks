import { useState } from "react";
import { adminLogin } from "../services/api";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const token = await adminLogin(username, password);

      sessionStorage.setItem("adminToken", token);

      onLogin(token);
    } catch (err) {
      console.error("Admin login error:", err);

      if (err.response?.status === 401) {
        setError("Invalid username or password.");
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="admin-logo">DS</div>

        <span className="eyebrow">THE DETAILING SHARKS</span>

        <h2>ADMIN LOGIN</h2>

        <p>Sign in to manage your detailing studio.</p>

        <div className="admin-form-field">
          <label>Username</label>

          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <div className="admin-form-field">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && <p className="admin-error">{error}</p>}

        <button
          type="submit"
          className="btn-primary admin-login-button"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <a href="/" className="admin-back-link">
          Back to Website
        </a>
      </form>
    </div>
  );
}

export default AdminLogin;
