
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/RoleSelection.css";

function RoleSelection() {
    const navigate = useNavigate();

    return (
        <main className="role-page">
            {/* LEFT IMAGE */}
            <section className="role-image-section">
                <img
                    src="/images/ayurveda-login.jpg"
                    alt="Ayurvedic herbs and spices"
                    className="role-image"
                />
            </section>

            {/* RIGHT CONTENT */}
            <section className="role-content-section">
                <div className="role-content">

                    <header className="role-brand">
                        <div className="role-logo">✿</div>
                        <h1>AURA</h1>
                        <p>Where ancient wisdom meets your wellbeing.</p>
                    </header>

                    <div className="role-intro">
                        <span>WELCOME TO AURA</span>
                        <h2>
                            Your wellness journey
                            <br />
                            <em>begins here.</em>
                        </h2>
                        <p>
                            A space where traditional Ayurvedic wisdom
                            meets modern personalised care.
                        </p>
                    </div>

                    <div className="role-options">
                        <button
                            className="role-card"
                            onClick={() => navigate("/patient-login")}
                        >
                            <div className="role-card-icon">♙</div>
                            <div className="role-card-text">
                                <h3>Continue as Patient</h3>
                                <p>
                                    Explore wellness, consult Ayurvedic doctors
                                    and manage your health journey.
                                </p>
                            </div>
                            <span className="role-arrow">→</span>
                        </button>

                        <button
                            className="role-card"
                            onClick={() => navigate("/doctor-login")}
                        >
                            <div className="role-card-icon">✚</div>
                            <div className="role-card-text">
                                <h3>Continue as Doctor</h3>
                                <p>
                                    Manage consultations, appointments
                                    and your professional practice.
                                </p>
                            </div>
                            <span className="role-arrow">→</span>
                        </button>
                    </div>

                    <div className="role-footer">
                        <p>Rooted in tradition. Designed for modern living.</p>
                    </div>

                </div>
            </section>
        </main>
    );
}

export default RoleSelection;
