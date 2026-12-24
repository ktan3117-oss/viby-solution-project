
import React from "react";
import { Link } from "react-router-dom";
import "./ApplicationSuccess.css";

function DoctorApplicationSubmitted() {
    return (
        <div className="application-page">
            <div className="application-card">

                <div className="application-brand">
                    <span className="application-symbol">✳</span>
                    <h1>AURA</h1>
                    <p>Where ancient wisdom meets your wellbeing.</p>
                </div>

                <div className="application-success-icon">
                    ✓
                </div>

                <span className="application-eyebrow">
                    DOCTOR PORTAL
                </span>

                <h2>Your application has been received.</h2>

                <p className="application-description">
                    Thank you for choosing to be a part of AURA.
                    Your professional details have been submitted
                    for review.
                </p>

                <div className="application-status">
                    <div className="status-icon">◷</div>
                    <div>
                        <h3>Verification in progress</h3>
                        <p>
                            Our team will review your professional
                            qualifications and registration details.
                        </p>
                    </div>
                </div>

                <p className="application-next-step">
                    Once your credentials are verified, you will
                    be able to access your doctor portal.
                </p>

                <Link to="/doctor-login" className="application-login-button">
                    Go to Doctor Login →
                </Link>

                <Link to="/" className="application-back-link">
                    ← Back to account selection
                </Link>

                <p className="application-footer">
                    AURA · Rooted in tradition. Designed for modern living.
                </p>

            </div>
        </div>
    );
}

export default DoctorApplicationSubmitted;
