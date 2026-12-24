
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Login.css";

function DoctorLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        alert("Doctor login UI is working! Backend will be connected later.");
    };

    const handleForgotPassword = () => {
        navigate("/forgot-password", {
            state: { role: "doctor" }
        });
    };

    return (
        <main className="login-page">

            {/* LEFT IMAGE */}
            <section className="login-image-section">
                <img
                    src="/images/ayurveda-login.jpg"
                    alt="Traditional Ayurveda spices"
                    className="login-image"
                />
            </section>

            {/* RIGHT CONTENT */}
            <section className="login-content-section">
                <div className="login-content">

                    {/* BRAND */}
                    <header className="brand-header">
                        <div className="botanical-logo">✿</div>
                        <h1 className="brand-name">AURA</h1>
                        <p className="brand-tagline">
                            Where ancient wisdom meets your wellbeing.
                        </p>
                    </header>

                    {/* INTRODUCTION */}
                    <section className="brand-introduction">
                        <p className="intro-eyebrow">DOCTOR PORTAL</p>

                        <h2>
                            Care begins with
                            <br />
                            <span>connection.</span>
                        </h2>

                        <p className="intro-description">
                            Access your professional space to manage consultations,
                            appointments and your Ayurvedic practice.
                        </p>
                    </section>

                    {/* LOGIN FORM */}
                    <section className="login-form-section">

                        <div className="form-heading">
                            <h2>Welcome, Doctor</h2>
                            <p>Sign in to your professional account.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label htmlFor="doctor-email">
                                    Email address
                                </label>

                                <input
                                    id="doctor-email"
                                    type="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="doctor-password">
                                    Password
                                </label>

                                <div className="password-wrapper">
                                    <input
                                        id="doctor-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                <div className="forgot-password-row">
                                    <a
                                        href="/forgot-password"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleForgotPassword();
                                        }}
                                    >
                                        Forgot password?
                                    </a>
                                </div>
                            </div>

                            <div className="form-options">
                                <label className="remember-label">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <span>Remember me</span>
                                </label>
                            </div>

                            <button type="submit" className="login-button">
                                Sign in to Doctor Portal
                                <span>→</span>
                            </button>

                        </form>

                        <p className="signup-text">
                            New to AURA?{" "}
                            <a
                                href="/doctor-register"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/doctor-register");
                                }}
                            >
                                Register as a Doctor
                            </a>
                        </p>

                        <p className="signup-text">
                            Are you a patient?{" "}
                            <a
                                href="/patient-login"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/patient-login");
                                }}
                            >
                                Patient login
                            </a>
                        </p>

                    </section>

                    <footer className="login-footer">
                        <p>© 2026 AURA. A journey towards balanced living.</p>
                    </footer>

                    <button
                        className="back-to-role"
                        onClick={() => navigate("/")}
                    >
                        ← Back to account selection
                    </button>

                </div>
            </section>
        </main>
    );
}

export default DoctorLogin;


