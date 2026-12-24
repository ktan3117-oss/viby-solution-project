
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
    const navigate = useNavigate();
    const location = useLocation();

    // Identify whether the user came from Patient or Doctor Login
    const role = location.state?.role || "patient";

    const loginPath =
        role === "doctor" ? "/doctor-login" : "/patient-login";

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        // Frontend demonstration only.
        // Actual password recovery will be connected to the backend later.
        navigate("/reset-password", {
            state: { email, role }
        });
    };

    return (
        <div className="forgot-page">

            {/* LEFT IMAGE */}
            <div className="forgot-image"></div>

            {/* RIGHT CONTENT */}
            <div className="forgot-content">
                <div className="forgot-card">

                    {/* BRAND */}
                    <header className="forgot-brand">
                        <span className="forgot-symbol">✳</span>
                        <h1>AURA</h1>
                        <p>Where ancient wisdom meets your wellbeing.</p>
                    </header>

                    {/* ICON */}
                    <div className="forgot-icon">
                        ↗
                    </div>

                    <span className="forgot-eyebrow">
                        ACCOUNT RECOVERY
                    </span>

                    <h2>Recover your account.</h2>

                    <p className="forgot-description">
                        Forgot your password? Enter your registered email
                        address to continue with the password recovery process.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="forgot-form-group">
                            <label htmlFor="forgot-email">
                                Email address
                            </label>

                            <input
                                id="forgot-email"
                                type="email"
                                placeholder="Enter your registered email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <p className="forgot-error">{error}</p>
                        )}

                        <button
                            type="submit"
                            className="forgot-button"
                        >
                            Continue →
                        </button>

                    </form>

                    <Link
                        to={loginPath}
                        className="forgot-back"
                    >
                        ← Back to login
                    </Link>

                    <div className="forgot-footer">
                        AURA · Rooted in tradition. Designed for modern living.
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;



