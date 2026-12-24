
import React, { useState } from "react";
import "../../styles/Login.css";

function BotanicalLogo() {
  return (
    <svg
      className="botanical-logo"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 52V17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M32 35C19 35 13 27 13 16C25 16 32 23 32 35Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M32 27C32 15 39 8 51 8C51 20 44 27 32 27Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M32 45C42 45 48 39 48 30C38 30 32 36 32 45Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M22 54H42"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect your backend authentication API here.
    console.log("Login submitted:", {
      email,
      password,
      rememberMe,
    });
  };

  return (
    <main className="login-page">
      {/* LEFT IMAGE SECTION */}
      <section className="login-image-section">
        <img
          src="/images/ayurveda-login.jpg"
          alt="Traditional Ayurveda spices and ingredients"
          className="login-image"
        />
      </section>

      {/* RIGHT CONTENT SECTION */}
      <section className="login-content-section">
        <div className="login-content">

          {/* BRAND */}
          <header className="brand-header">
            <BotanicalLogo />

            <h1 className="brand-name">AURA</h1>

            <p className="brand-tagline">
              Where ancient wisdom meets your wellbeing.
            </p>
          </header>

          {/* INTRODUCTION */}
          <section className="brand-introduction">
            <p className="intro-eyebrow">YOUR WELLNESS JOURNEY BEGINS HERE</p>

            <h2>
              Find your balance.
              <br />
              <span>Live in harmony.</span>
            </h2>

            <p className="intro-description">
              Discover the balance of traditional Ayurvedic knowledge
              and modern healthcare, bringing personalised wellness
              guidance closer to you.
            </p>
          </section>

          {/* THREE TRUST PILLARS */}
          <section className="trust-pillars">

            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 27V9M16 18C8 18 5 13 5 7C12 7 16 11 16 18ZM16 14C16 7 20 4 27 4C27 11 23 14 16 14Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Ayurvedic Wisdom</h3>
              <p>Rooted in tradition</p>
            </div>

            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 4L26 8V15C26 22 21 26 16 28C11 26 6 22 6 15V8L16 4Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 16L14.5 19.5L21 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Informed Care</h3>
              <p>Knowledge-led wellness</p>
            </div>

            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 27S5 21 5 12.5C5 8.5 8 6 11.5 6C13.5 6 15 7 16 9C17 7 18.5 6 20.5 6C24 6 27 8.5 27 12.5C27 21 16 27 16 27Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Personal Care</h3>
              <p>Centred around you</p>
            </div>

          </section>

          {/* LOGIN FORM */}
          <section className="login-form-section">
            <div className="form-heading">
              <h2>Welcome back</h2>
              <p>Sign in to continue your wellness journey.</p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <div className="forgot-password-row">
                  <a href="/forgot-password">Forgot password?</a>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
              </div>

              <button type="submit" className="login-button">
                Sign in
                <span aria-hidden="true">→</span>
              </button>

            </form>

            <p className="signup-text">
              New to AURA?{" "}
              <a href="/register">Create an account</a>
            </p>
          </section>

          <footer className="login-footer">
            <p>© 2026 AURA. A journey towards balanced living.</p>
          </footer>

        </div>
      </section>
    </main>
  );
}

export default Login;






