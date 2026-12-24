
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./DoctorRegister.css";

function DoctorRegister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        dob: "",
        qualification: "",
        specialization: "",
        registrationNumber: "",
        experience: "",
        clinicName: "",
        clinicAddress: "",
        password: "",
        confirmPassword: "",
    });

    const [documents, setDocuments] = useState({
        degreeCertificate: null,
        registrationCertificate: null,
        profilePhoto: null,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");

    const today = new Date();
    const maximumDOB = new Date(
        today.getFullYear() - 18,
        today.getMonth(),
        today.getDate()
    )
        .toISOString()
        .split("T")[0];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const file = files[0];

        if (!file) return;

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Please upload a PDF, JPG or PNG file.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Each document must be smaller than 5 MB.");
            e.target.value = "";
            return;
        }

        setError("");

        setDocuments((prev) => ({
            ...prev,
            [name]: file,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (formData.dob > maximumDOB) {
            setError("Doctors must be at least 18 years old.");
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

        if (
            !documents.degreeCertificate ||
            !documents.registrationCertificate
        ) {
            setError(
                "Please upload your degree and medical registration certificates."
            );
            return;
        }

        if (!e.target.terms.checked) {
            setError("Please accept the declaration and terms.");
            return;
        }

        // Frontend demonstration only.
        // Connect a secure backend upload API before real registration.
        navigate("/doctor-application-submitted");
    };

    return (
        <div className="doctor-register-page">
            <div className="doctor-register-image"></div>

            <div className="doctor-register-content">
                <div className="doctor-register-form-wrapper">

                    <header className="doctor-register-brand">
                        <span className="doctor-brand-symbol">✳</span>
                        <h1>AURA</h1>
                        <p>Where ancient wisdom meets your wellbeing.</p>
                    </header>

                    <div className="doctor-register-heading">
                        <span className="doctor-eyebrow">DOCTOR PORTAL</span>
                        <h2>Join our network of healers.</h2>
                        <p>
                            Bring your Ayurvedic expertise to a community
                            dedicated to personalised wellness.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="doctor-register-form">

                        {/* PROFESSIONAL INFORMATION */}
                        <section className="doctor-form-section">
                            <h3>Professional Information</h3>

                            <div className="doctor-form-group">
                                <label>Full name *</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label>Email address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="doctor-form-group">
                                    <label>Phone number *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="10-digit phone number"
                                        pattern="[0-9]{10}"
                                        maxLength="10"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="doctor-form-group">
                                <label>Date of birth *</label>
                                <input
                                    type="date"
                                    name="dob"
                                    max={maximumDOB}
                                    value={formData.dob}
                                    onChange={handleChange}
                                    required
                                />
                                <small>Applicants must be at least 18 years old.</small>
                            </div>
                        </section>

                        {/* MEDICAL CREDENTIALS */}
                        <section className="doctor-form-section">
                            <h3>Medical Credentials</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label>Medical qualification *</label>
                                    <select
                                        name="qualification"
                                        value={formData.qualification}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select qualification</option>
                                        <option value="BAMS">BAMS</option>
                                        <option value="MD Ayurveda">MD Ayurveda</option>
                                        <option value="MS Ayurveda">MS Ayurveda</option>
                                        <option value="PhD Ayurveda">PhD Ayurveda</option>
                                        <option value="Other">Other recognised qualification</option>
                                    </select>
                                </div>

                                <div className="doctor-form-group">
                                    <label>Specialisation *</label>
                                    <select
                                        name="specialization"
                                        value={formData.specialization}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select specialisation</option>
                                        <option value="Kayachikitsa">Kayachikitsa</option>
                                        <option value="Panchakarma">Panchakarma</option>
                                        <option value="Prasuti Tantra">Prasuti Tantra</option>
                                        <option value="Shalya Tantra">Shalya Tantra</option>
                                        <option value="Shalakya Tantra">Shalakya Tantra</option>
                                        <option value="Kaumarbhritya">Kaumarbhritya</option>
                                        <option value="Swasthavritta">Swasthavritta</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="doctor-form-group">
                                    <label>Medical council registration number *</label>
                                    <input
                                        type="text"
                                        name="registrationNumber"
                                        placeholder="Enter registration number"
                                        value={formData.registrationNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="doctor-form-group">
                                    <label>Years of experience *</label>
                                    <select
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select experience</option>
                                        <option value="0-1">Less than 1 year</option>
                                        <option value="1-3">1–3 years</option>
                                        <option value="3-5">3–5 years</option>
                                        <option value="5-10">5–10 years</option>
                                        <option value="10+">10+ years</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        {/* PRACTICE INFORMATION */}
                        <section className="doctor-form-section">
                            <h3>Practice Information</h3>

                            <div className="doctor-form-group">
                                <label>Clinic / Hospital name</label>
                                <input
                                    type="text"
                                    name="clinicName"
                                    placeholder="Enter clinic or hospital name"
                                    value={formData.clinicName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="doctor-form-group">
                                <label>Clinic address</label>
                                <textarea
                                    name="clinicAddress"
                                    placeholder="Enter your clinic address"
                                    rows="3"
                                    value={formData.clinicAddress}
                                    onChange={handleChange}
                                />
                            </div>
                        </section>

                        {/* DOCUMENT VERIFICATION */}
                        <section className="doctor-form-section">
                            <h3>Document Verification</h3>

                            <p className="doctor-section-description">
                                Upload your professional documents so our team
                                can verify your medical credentials.
                            </p>

                            <div className="doctor-upload-group">
                                <label>Ayurvedic degree certificate *</label>
                                <div className="doctor-upload-box">
                                    <input
                                        type="file"
                                        name="degreeCertificate"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={handleFileChange}
                                        required
                                    />
                                    <span>Upload degree certificate</span>
                                    <small>PDF, JPG or PNG · Maximum 5 MB</small>
                                    {documents.degreeCertificate && (
                                        <p className="doctor-file-success">
                                            ✓ {documents.degreeCertificate.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="doctor-upload-group">
                                <label>Medical council registration certificate *</label>
                                <div className="doctor-upload-box">
                                    <input
                                        type="file"
                                        name="registrationCertificate"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={handleFileChange}
                                        required
                                    />
                                    <span>Upload registration certificate</span>
                                    <small>PDF, JPG or PNG · Maximum 5 MB</small>
                                    {documents.registrationCertificate && (
                                        <p className="doctor-file-success">
                                            ✓ {documents.registrationCertificate.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="doctor-upload-group">
                                <label>Profile photograph (optional)</label>
                                <div className="doctor-upload-box">
                                    <input
                                        type="file"
                                        name="profilePhoto"
                                        accept=".jpg,.jpeg,.png"
                                        onChange={handleFileChange}
                                    />
                                    <span>Upload profile photograph</span>
                                    <small>JPG or PNG · Maximum 5 MB</small>
                                    {documents.profilePhoto && (
                                        <p className="doctor-file-success">
                                            ✓ {documents.profilePhoto.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <p className="doctor-document-note">
                                Your documents will be used for professional
                                verification and should be handled securely.
                            </p>
                        </section>

                        {/* PASSWORD */}
                        <section className="doctor-form-section">
                            <h3>Create your password</h3>

                            <div className="doctor-form-group doctor-password-group">
                                <label>Password *</label>
                                <div className="doctor-password-input">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Minimum 8 characters"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength="8"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <div className="doctor-form-group doctor-password-group">
                                <label>Confirm password *</label>
                                <div className="doctor-password-input">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Re-enter your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        minLength="8"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(!showConfirmPassword)
                                        }
                                    >
                                        {showConfirmPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>
                        </section>

                        <div className="doctor-terms">
                            <input type="checkbox" name="terms" id="doctor-terms" required />
                            <label htmlFor="doctor-terms">
                                I confirm that the professional information and
                                documents provided are accurate and agree to the
                                Terms and Privacy Policy.
                            </label>
                        </div>

                        {error && (
                            <div className="doctor-form-error">{error}</div>
                        )}

                        <button type="submit" className="doctor-submit-button">
                            Submit Registration <span>→</span>
                        </button>

                        <p className="doctor-signin-link">
                            Already registered? <Link to="/doctor-login">Sign in</Link>
                        </p>

                        <Link to="/" className="doctor-back-link">
                            ← Back to account selection
                        </Link>
                    </form>

                    <footer className="doctor-register-footer">
                        Doctor accounts require verification of professional
                        qualifications and registration credentials before approval.
                    </footer>

                </div>
            </div>
        </div>
    );
}

export default DoctorRegister;

