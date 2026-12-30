
import { Leaf, Mail, ArrowUpRight } from "lucide-react";

function Footer() {
    return (
        <footer className="aura-footer" id="about">
            <div className="footer-container">

                {/* FOOTER TOP */}
                <div className="footer-top">

                    <div className="footer-brand">
                        <div className="footer-logo">
                            <Leaf size={25} strokeWidth={1.3} />
                            <span>AURA</span>
                        </div>

                        <p className="footer-tagline">
                            Where ancient wisdom meets your wellbeing.
                        </p>

                        <p className="footer-description">
                            Bringing the timeless wisdom of Ayurveda into
                            your everyday wellness journey through
                            personalised care and thoughtful living.
                        </p>

                        <div className="footer-socials">
                            <a
                                href="mailto:hello@aura.com"
                                aria-label="Email AURA"
                            >
                                <Mail />
                            </a>

                            <a href="#home" aria-label="Back to home">
                                <Leaf />
                            </a>
                        </div>
                    </div>

                    {/* FOOTER LINKS */}
                    <div className="footer-links">

                        <div className="footer-column">
                            <h3>EXPLORE</h3>
                            <a href="#home">Home</a>
                            <a href="#approach">Our Approach</a>
                            <a href="#consultations">Wellness Categories</a>
                            <a href="#experiences">Patient Experiences</a>
                        </div>

                        <div className="footer-column">
                            <h3>WELLNESS</h3>
                            <a href="#doctors">Find a Doctor</a>
                            <a href="#how-it-works">How It Works</a>
                            <a href="#shop">Shop Products</a>
                            <a href="#consultation-options">Consultations</a>
                        </div>

                        <div className="footer-column">
                            <h3>GET IN TOUCH</h3>
                            <a href="mailto:hello@aura.com">hello@aura.com</a>
                            <a href="mailto:hello@aura.com">Contact Us</a>
                            <a href="#about">About AURA</a>
                            <a href="#home">Back to Top ↑</a>
                        </div>

                    </div>
                </div>

                {/* NEWSLETTER */}
                <div className="footer-newsletter">

                    <div>
                        <span className="footer-eyebrow">
                            A LITTLE WELLNESS IN YOUR INBOX
                        </span>

                        <h2>
                            Make space for <em>wellbeing.</em>
                        </h2>

                        <p>
                            Receive thoughtful wellness insights and
                            updates from AURA.
                        </p>
                    </div>

                    <form
                        className="footer-newsletter-form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            alert("Thank you for your interest in AURA!");
                            event.target.reset();
                        }}
                    >
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            aria-label="Email address"
                            required
                        />

                        <button type="submit" aria-label="Subscribe">
                            <ArrowUpRight size={20} />
                        </button>
                    </form>

                </div>

                {/* FOOTER BOTTOM */}
                <div className="footer-bottom">

                    <span>© 2026 AURA. ALL RIGHTS RESERVED.</span>

                    <div>
                        <a href="#privacy">PRIVACY POLICY</a>
                        <a href="#terms">TERMS & CONDITIONS</a>
                    </div>

                    <span>MADE WITH CARE ✳</span>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
