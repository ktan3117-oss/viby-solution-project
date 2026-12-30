
import { useState } from "react";

import {
  ArrowUpRight,
  Menu,
  X,
  Leaf,
  Flower2,
  Sparkles,
  Video,
  MessageCircle,
  CalendarDays,
} from "lucide-react";

import DoctorsSection from "./components/DoctorsSection";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import ShopSection from "./components/ShopSection";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <Flower2 size={25} strokeWidth={1.4} />
          </span>
          AURA
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#approach" onClick={closeMenu}>Our Approach</a>
          <a href="#consultations" onClick={closeMenu}>Consultations</a>
          <a href="#shop" onClick={closeMenu}>Shop</a>
          <a href="#about" onClick={closeMenu}>About</a>

          <a
            href="#login"
            className="mobile-login"
            onClick={closeMenu}
          >
            Login / Sign up
          </a>
        </div>

        <div className="nav-actions">
          <a href="#login" className="login-link">
            Login
          </a>

          <a href="#doctors" className="nav-cta">
            Find your doctor
            <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-background-decoration">
          <span>A</span>
        </div>

        <div className="hero-content">
          <div className="hero-eyebrow">
            <Leaf size={15} />
            <span>THE AURA WELLNESS EXPERIENCE</span>
          </div>

          <h1>
            Rooted in
            <br />
            nature.
            <br />
            <em>Made for you.</em>
          </h1>

          <p className="hero-description">
            Your wellness deserves more than a one-size-fits-all
            approach. Discover the wisdom of Ayurveda with
            personalised care and a modern perspective.
          </p>

          <div className="hero-buttons">
            <a href="#doctors" className="primary-btn">
              Explore consultations
              <ArrowUpRight size={17} />
            </a>

            <a href="#approach" className="secondary-btn">
              Discover AURA
            </a>
          </div>

          <div className="hero-signature">
            <span className="signature-line"></span>
            <span>WHERE ANCIENT WISDOM MEETS YOUR WELLBEING</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="main-photo">
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=85"
              alt="Natural botanical wellness ingredients"
            />
          </div>

          <div className="photo-number">01 / AURA</div>

          <div className="wellness-card">
            <div className="wellness-icon">
              <Sparkles size={21} strokeWidth={1.4} />
            </div>

            <div>
              <span>YOUR WELLNESS JOURNEY</span>
              <h3>Begin with balance.</h3>
            </div>
          </div>

          <div className="vertical-caption">
            A MORE MINDFUL WAY TO LIVE
          </div>
        </div>
      </section>

      {/* WELLNESS CATEGORIES */}
      <section className="wellness-section" id="consultations">
        <div className="wellness-heading">
          <div>
            <span className="section-eyebrow">
              <span></span> YOUR WELLNESS, YOUR WAY
            </span>

            <h2>
              Where would you like
              <br />
              to begin <em>healing?</em>
            </h2>
          </div>

          <p>
            Every wellness journey is different.
            Explore the areas that matter to you
            and find a more thoughtful way forward.
          </p>
        </div>

        <div className="wellness-grid">
          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&q=85"
              alt="Natural skincare"
            />

            <div className="category-overlay">
              <span>01 / SKIN & HAIR</span>
              <h3>Skin & Hair</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>

          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85"
              alt="Healthy fresh food"
            />

            <div className="category-overlay">
              <span>02 / GUT HEALTH</span>
              <h3>Gut & Digestion</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>

          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=85"
              alt="Peaceful meditation"
            />

            <div className="category-overlay">
              <span>03 / MIND & BODY</span>
              <h3>Stress & Sleep</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>

          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=85"
              alt="Wellness movement"
            />

            <div className="category-overlay">
              <span>04 / WOMEN'S HEALTH</span>
              <h3>Women's Wellness</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>

          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&q=85"
              alt="Yoga and movement"
            />

            <div className="category-overlay">
              <span>05 / MOVEMENT</span>
              <h3>Joint & Mobility</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>

          <a href="#doctors" className="wellness-category">
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85"
              alt="Nature at sunrise"
            />

            <div className="category-overlay">
              <span>06 / EVERYDAY CARE</span>
              <h3>Everyday Wellness</h3>
              <div className="category-arrow">
                <ArrowUpRight size={19} />
              </div>
            </div>
          </a>
        </div>

        <div className="wellness-footer">
          <p>Not sure where to start?</p>

          <a href="#approach">
            Discover your wellness journey
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* DOCTORS DIRECTORY */}
      <div id="doctors">
        <DoctorsSection />
      </div>

      {/* HOW AURA WORKS */}
      <HowItWorks />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* CONSULTATION OPTIONS */}
      <section
        className="consultation-banner"
        id="consultation-options"
      >
        <div className="consultation-banner-content">
          <span className="section-eyebrow">
            CARE THAT FITS YOUR DAY
          </span>

          <h2>
            Talk to a practitioner,
            <br />
            wherever you are.
          </h2>

          <p>
            Explore online consultation options and find a
            convenient way to discuss your wellness questions
            with a practitioner.
          </p>

          <a href="#doctors" className="consultation-explore-btn">
            Explore practitioners
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="consultation-options">
          <a href="#doctors" className="consultation-option">
            <span className="consultation-icon">
              <Video size={21} />
            </span>

            <div>
              <h3>Video consultation</h3>
              <p>Talk face-to-face online</p>
            </div>

            <ArrowUpRight size={19} />
          </a>

          <a href="#doctors" className="consultation-option">
            <span className="consultation-icon">
              <MessageCircle size={21} />
            </span>

            <div>
              <h3>Chat consultation</h3>
              <p>Explore text-based care options</p>
            </div>

            <ArrowUpRight size={19} />
          </a>

          <a href="#doctors" className="consultation-option">
            <span className="consultation-icon">
              <CalendarDays size={21} />
            </span>

            <div>
              <h3>Book an appointment</h3>
              <p>Choose a practitioner and time</p>
            </div>

            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      {/* SHOP */}
      <ShopSection />

      {/* PHILOSOPHY */}
      <section className="intro-section" id="approach">
        <div className="intro-left">
          <span className="section-eyebrow">
            <span></span> OUR PHILOSOPHY
          </span>

          <h2>
            Wellness is
            <br />
            <em>personal.</em>
          </h2>
        </div>

        <div className="intro-right">
          <p>
            We believe true wellbeing begins when you understand
            your body, listen to its needs, and find a balance
            that feels right for you.
          </p>

          <a href="#about" className="intro-link">
            Get to know AURA
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="intro-leaf">
          <Leaf size={62} strokeWidth={0.8} />
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="brand-strip">
        <div>
          <Leaf size={17} />
          <span>ANCIENT WISDOM</span>
        </div>

        <span className="strip-dot">✳</span>

        <div>
          <Flower2 size={17} />
          <span>PERSONALISED CARE</span>
        </div>

        <span className="strip-dot">✳</span>

        <div>
          <Sparkles size={17} />
          <span>MODERN WELLNESS</span>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

export default App;
