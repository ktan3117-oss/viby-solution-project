
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./VerifyEmail.css";

function VerifyEmail() {
    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email || "your registered email";
    const role = location.state?.role || "patient";

    const [otp, setOtp] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleOtpChange = (event) => {
        const value = event.target.value.replace(/\D/g, "").slice(0, 6);
        setOtp(value);
        setMessage("");
    };

    const handleVerify = async (event) => {
        event.preventDefault();

        if (otp.length !== 6) {
            setMessage("Please enter the complete 6-digit verification code.");
            return;
        }

        setLoading(true);
        setMessage("");

        // Backend OTP verification will be connected here.
        // Do not treat an OTP as verified until the server confirms it.

        setMessage("The verification API is not connected yet.");
        setLoading(false);
    };

    const handleResend = () => {
        // Backend resend OTP API will be connected here.
        setMessage("The resend email API is not connected yet.");
    };

    return (
        <div className="verify-page">
            <div className="verify-image"></div>

            <div className="verify-content">
                <div className="verify-card">

                    <div className="verify-brand">
                        <span className="verify-symbol">✳</span>
                        <h1>AURA</h1>
                        <p>Where ancient wisdom meets your wellbeing.</p>
                    </div>

                    <div className="verify-icon">✉</div>

                    <span className="verify-eyebrow">
                        EMAIL VERIFICATION
                    </span>

                    <h2>Verify your email address.</h2>

                    <p className="verify-description">
                        We've sent a six-digit verification code to:
                    </p>

                    <p className="verify-email">{email}</p>

                    <form onSubmit={handleVerify}>
                        <label htmlFor="otp">Verification code</label>

                        <input
                            id="otp"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="Enter 6-digit code"
                            value={otp}
                            onChange={handleOtpChange}
                            maxLength={6}
                        />

                        {message && (
                            <p className="verify-message">{message}</p>
                        )}

                        <button
                            type="submit"
                            className="verify-button"
                            disabled={loading}
                        >
                            {loading ? "Verifying..." : "Verify email →"}
                        </button>
                    </form>

                    <div className="resend-section">
                        Didn't receive the code?
                        <button type="button" onClick={handleResend}>
                            Resend code
                        </button>
                    </div>

                    <Link
                        to={role === "doctor" ? "/doctor-register" : "/patient-register"}
                        className="verify-back"
                    >
                        ← Back to registration
                    </Link>

                    <div className="verify-footer">
                        AURA · Rooted in tradition. Designed for modern living.
                    </div>

                </div>
            </div>
        </div>
    );
}

export default VerifyEmail;
