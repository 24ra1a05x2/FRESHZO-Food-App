import React from 'react'
import { Link } from 'react-router-dom'
import './Aboutus.css'

function AboutUs() {
  return (
    <div className="about-page">

      {/* HEADER */}
      <header className="about-header">
        <Link to="/home" className="about-logo">
          🛒 FRESHZO
        </Link>

        <nav>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/aboutus">About Us</Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About FRESHZO</h1>
          <p>Freshness at Your Doorstep ❤️</p>

          <span>
            Your trusted online grocery shopping destination.
            We bring fresh vegetables, fruits, meat and daily
            essentials directly to your doorstep.
          </span>

          <Link to="/home" className="about-shop-btn">
            Start Shopping →
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
          alt="Fresh groceries"
        />
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
            alt="Fresh vegetables"
          />
        </div>

        <div className="story-content">
          <h2>Our Story</h2>

          <p>
            Welcome to FRESHZO! We believe that fresh and
            healthy food makes every family happy.
          </p>

          <p>
            FRESHZO was created to make grocery shopping
            simple, convenient and enjoyable. Our goal is to
            provide quality products at affordable prices.
          </p>

          <p>
            From fresh vegetables  to meat and
            everyday essentials, we aim to make your shopping
            experience easy and comfortable.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-section">
        <div className="mission-card">
          <div>🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make fresh, quality groceries easily accessible
            to everyone through a simple and convenient
            online shopping experience.
          </p>
        </div>

        <div className="mission-card">
          <div>🌟</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted grocery shopping destination
            known for freshness, quality, affordability and
            customer satisfaction.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <h2>Why Choose FRESHO?</h2>

        <p className="why-subtitle">
          We make everyday grocery shopping better.
        </p>

        <div className="why-grid">
          <div className="why-card">
            <span>🥬</span>
            <h3>Fresh Products</h3>
            <p>Fresh grocery products for your everyday needs.</p>
          </div>

          <div className="why-card">
            <span>💰</span>
            <h3>Affordable Prices</h3>
            <p>Quality products at reasonable prices.</p>
          </div>

          <div className="why-card">
            <span>🚚</span>
            <h3>Easy Shopping</h3>
            <p>Convenient online grocery shopping experience.</p>
          </div>

          <div className="why-card">
            <span>❤️</span>
            <h3>Customer First</h3>
            <p>Your satisfaction is important to us.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact">
        <h2>Get In Touch With Us</h2>

        <p>
          Have questions or suggestions? We would love to hear
          from you!
        </p>

        <a href="mailto:support@freshzo.com">
          Contact Us
        </a>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <h2>🛒 FRESHZO</h2>
        <p>Freshness at Your Doorstep.</p>
        <p>© 2026 FRESHZO. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default AboutUs