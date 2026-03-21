// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api"; // Using the axios instance with token interceptor

function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    // Basic client-side validation
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Using axios instance (automatic Authorization header if token exists, but not needed here)
      await API.post("/auth/register", {
        email,
        password,
      });

      // Success → go to login
      navigate("/login");
    } catch (err) {
      // Try to show backend error message if available
      const errorMsg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Registration failed. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex min-vh-100 bg-darker justify-content-center align-items-center p-4">
      <div
        className="card bg-dark-custom border-dark-custom p-4 shadow-lg"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <h3 className="text-center mb-4 fw-semibold">Create Account</h3>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => setError("")}
            ></button>
          </div>
        )}

        {/* Email field */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label text-muted-custom">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="form-control bg-dark text-light border-dark-custom input-focus"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            autoComplete="email"
          />
        </div>

        {/* Password field */}
        <div className="mb-3 position-relative">
          <label htmlFor="password" className="form-label text-muted-custom">
            Password
          </label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            className="form-control bg-dark text-light border-dark-custom input-focus pe-5"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <button
            type="button"
            className="btn btn-sm position-absolute end-0 top-50 translate-middle-y me-2 text-muted-custom"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex="-1"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Confirm Password field */}
        <div className="mb-4 position-relative">
          <label htmlFor="confirmPassword" className="form-label text-muted-custom">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            className="form-control bg-dark text-light border-dark-custom input-focus pe-5"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
          <button
            type="button"
            className="btn btn-sm position-absolute end-0 top-50 translate-middle-y me-2 text-muted-custom"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            tabIndex="-1"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Submit button */}
        <button
          className="btn btn-primary w-100 py-2 fw-medium"
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Creating account...
            </>
          ) : (
            "Register"
          )}
        </button>

        {/* Login link */}
        <p className="text-center mt-4 text-muted-custom">
          Already have an account?{" "}
          <Link to="/login" className="text-primary text-decoration-none fw-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;