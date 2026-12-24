
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/Register.css";

function getMaximumDOB() {
    const today = new Date();

    const maxDate = new Date(
        today.getFullYear() - 18,
        today.getMonth(),
        today.getDate()
    );

    return [
        maxDate.getFullYear(),
        String(maxDate.getMonth() + 1).padStart(2, "0"),
        String(maxDate.getDate()).padStart(2, "0"),
    ].join("-");
}

function isAtLeast18(dob) {
    if (!dob) return false;

    const birthDate = new Date(`${dob}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(birthDate.getTime()) || birthDate > today) {
        return false;
    }

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
            today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age >= 18;
}

function PatientRegister() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        dob: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError("");
        setSuccess("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!isAtLeast18(formData.dob)) {
            setError(
                "You must be at least 18 years old to create an AURA account."
            );
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!acceptedTerms) {
            setError(
                "Please accept the Terms & Conditions and Privacy Policy."
            );
            return;
        }

        setSuccess(
            "Your details are valid! Account creation and email verification will be available after backend integration."
        );
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <Link to="/" className="register-back">
                    ← Back to account selection
                </Link>

                {/* AURA BRANDING */}
                <div className="register-brand">
                    <span className="register-symbol">❋</span>
                    <h1>AURA</h1>
                    <p>Where ancient wisdom meets your wellbeing.</p>
                </div>

                {/* PAGE HEADING */}
                <div className="register-heading">
                    <span className="register-eyebrow">
                        PATIENT PORTAL
                    </span>

                    <h2>Create your account</h2>

                    <p>
                        Begin your personalised wellness journey.
                    </p>
                </div>

                {/* REGISTRATION FORM */}
                <form onSubmit={handleSubmit}>

                    <label htmlFor="fullName">Full name</label>
                    <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="phone">Phone number</label>
                    <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your 10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        maxLength="10"
                        title="Enter a valid 10-digit phone number"
                        autoComplete="tel"
                        required
                    />

                    <label htmlFor="dob">Date of birth</label>
                    <input
                        id="dob"
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        max={getMaximumDOB()}
                        required
                    />

                    <small className="age-note">
                        You must be at least 18 years old to register.
                    </small>

                    {/* PASSWORD */}
                    <label htmlFor="password">Password</label>

                    <div className="password-wrapper">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Create a password (minimum 8 characters)"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="8"
                            autoComplete="new-password"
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

                    {/* CONFIRM PASSWORD */}
                    <label htmlFor="confirmPassword">
                        Confirm password
                    </label>

                    <div className="password-wrapper">
                        <input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Re-enter your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                        >
                            {showConfirmPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    {/* TERMS AND PRIVACY */}
                    <div className="terms-container">
                        <input
                            id="acceptTerms"
                            type="checkbox"
                            checked={acceptedTerms}
                            onChange={(e) => {
                                setAcceptedTerms(e.target.checked);
                                setError("");
                            }}
                            required
                        />

                        <label htmlFor="acceptTerms">
                            I agree to AURA's <span>Terms & Conditions</span>
                            {" "}and <span>Privacy Policy</span>.
                        </label>
                    </div>

                    {/* ERROR AND SUCCESS */}
                    {error && (
                        <p className="register-error" role="alert">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="register-success" role="status">
                            {success}
                        </p>
                    )}

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="register-button"
                    >
                        Create Patient Account →
                    </button>

                </form>

                {/* FOOTER */}
                <p className="register-footer">
                    Already have an account?{" "}
                    <Link to="/patient-login">Sign in</Link>
                </p>

            </div>
        </div>
    );
}

export default PatientRegister;


