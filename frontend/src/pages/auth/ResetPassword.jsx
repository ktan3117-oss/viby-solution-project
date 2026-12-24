
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function ResetPassword() {
    const location = useLocation();

    // Identify whether the user is a patient or doctor
    const role = location.state?.role || "doctor";

    const loginPath =
        role === "patient" ? "/patient-login" : "/doctor-login";

    const loginLabel =
        role === "patient" ? "Patient Login" : "Doctor Login";

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setMessage(
            "Password updated successfully! You can now sign in."
        );

        setPassword("");
        setConfirmPassword("");
    };

    return (
        <div style={styles.page}>
            <div style={styles.image}></div>

            <div style={styles.content}>
                <div style={styles.card}>

                    <div style={styles.brand}>
                        <span style={styles.symbol}>✳</span>
                        <h1>AURA</h1>
                        <p>Where ancient wisdom meets your wellbeing.</p>
                    </div>

                    <div style={styles.icon}>✧</div>

                    <span style={styles.eyebrow}>
                        ACCOUNT SECURITY
                    </span>

                    <h2>Reset your password.</h2>

                    <p style={styles.description}>
                        Create a new secure password for your AURA account.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <label style={styles.label}>
                            New password
                        </label>

                        <div style={styles.passwordBox}>
                            <input
                                style={styles.input}
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                minLength="8"
                                required
                            />

                            <button
                                type="button"
                                style={styles.show}
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        <label style={styles.label}>
                            Confirm new password
                        </label>

                        <div style={styles.passwordBox}>
                            <input
                                style={styles.input}
                                type={showConfirm ? "text" : "password"}
                                placeholder="Re-enter new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                minLength="8"
                                required
                            />

                            <button
                                type="button"
                                style={styles.show}
                                onClick={() =>
                                    setShowConfirm(!showConfirm)
                                }
                            >
                                {showConfirm ? "Hide" : "Show"}
                            </button>
                        </div>

                        <p style={styles.hint}>
                            Use at least 8 characters.
                        </p>

                        {error && (
                            <p style={styles.error}>{error}</p>
                        )}

                        {message && (
                            <p style={styles.success}>{message}</p>
                        )}

                        <button
                            type="submit"
                            style={styles.submit}
                        >
                            Reset Password →
                        </button>
                    </form>

                    <Link to={loginPath} style={styles.link}>
                        ← Back to {loginLabel}
                    </Link>

                    <div style={styles.footer}>
                        AURA · Rooted in tradition. Designed for modern living.
                    </div>

                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        background: "#F5F0E5",
        fontFamily: "Arial, sans-serif",
    },

    image: {
        width: "42%",
        minHeight: "100vh",
        backgroundImage: "url('/images/ayurveda-login.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
    },

    content: {
        width: "58%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "45px 25px",
        boxSizing: "border-box",
    },

    card: {
        width: "100%",
        maxWidth: "470px",
        textAlign: "center",
    },

    brand: {
        marginBottom: "35px",
        color: "#244C3A",
    },

    symbol: {
        fontSize: "24px",
    },

    icon: {
        margin: "0 auto 20px",
        width: "55px",
        height: "55px",
        borderRadius: "50%",
        background: "#E9EDE5",
        color: "#244C3A",
        display: "grid",
        placeItems: "center",
        fontSize: "28px",
    },

    eyebrow: {
        fontSize: "10px",
        letterSpacing: "4px",
        color: "#806348",
    },

    description: {
        color: "#777",
        fontSize: "14px",
        lineHeight: 1.7,
        marginBottom: "30px",
    },

    label: {
        display: "block",
        textAlign: "left",
        fontSize: "13px",
        color: "#405447",
        margin: "18px 0 8px",
    },

    passwordBox: {
        display: "flex",
        border: "1px solid #DEDCD3",
        background: "#fff",
        borderRadius: "5px",
        overflow: "hidden",
    },

    input: {
        flex: 1,
        minWidth: 0,
        padding: "15px",
        border: "none",
        outline: "none",
        fontSize: "13px",
        background: "transparent",
    },

    show: {
        border: "none",
        background: "transparent",
        color: "#244C3A",
        padding: "0 14px",
        cursor: "pointer",
    },

    hint: {
        textAlign: "left",
        color: "#999",
        fontSize: "11px",
    },

    submit: {
        width: "100%",
        padding: "15px",
        marginTop: "20px",
        background: "#315F50",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    error: {
        color: "#B23B36",
        fontSize: "13px",
    },

    success: {
        color: "#315F50",
        fontSize: "13px",
    },

    link: {
        display: "inline-block",
        marginTop: "25px",
        color: "#244C3A",
        textDecoration: "none",
        fontSize: "13px",
    },

    footer: {
        borderTop: "1px solid #DEDCD3",
        marginTop: "35px",
        paddingTop: "20px",
        color: "#999",
        fontSize: "10px",
    },
};

export default ResetPassword;
