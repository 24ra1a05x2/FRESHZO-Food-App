
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // SEARCH FUNCTION
  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {

      toast.success("Searching for " + search.trim() + "!", {
        autoClose: 5000
      });

      navigate(`/veg?search=${encodeURIComponent(search.trim())}`);

    } else {

      toast.warning("Please enter a product name!", {
        autoClose: 5000
      });

    }
  };

  // SHOP NOW FUNCTION
  const handleShopNow = () => {
    toast.info("Welcome to FRESHZO! Start Shopping.", {
      autoClose: 5000
    });
  };

  // KNOW MORE FUNCTION
  const handleKnowMore = () => {
    toast.info("Welcome to FRESHZO About Us!", {
      autoClose: 5000
    });
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <div className="hero-content">

          <span className="hero-tag">
            FRESHNESS YOU CAN TRUST
          </span>

          <h1>
            Fresh Food,
            <br />
            <span>Happy Life!</span>
          </h1>

          <p>
            Welcome to FRESHZO – your everyday grocery destination.
            Get fresh vegetables, quality meat and daily essentials
            delivered to your doorstep.
          </p>

          {/* SEARCH BAR */}
          <form className="home-search" onSubmit={handleSearch}>

            <input
              type="text"
              placeholder="Search for vegetables, chicken, fruits..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">
              Search
            </button>

          </form>

          <div className="hero-buttons">

            <Link
              to="/veg"
              className="primary-btn"
              onClick={handleShopNow}
            >
              Shop Now
            </Link>

            <Link
              to="/aboutus"
              className="secondary-btn"
              onClick={handleKnowMore}
            >
              Know More
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh vegetables and groceries"
          />

          <div className="hero-image-badge">

            <span>🥬</span>

            <div>
              <strong>100% Fresh</strong>
              <small>Everyday groceries</small>
            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="feature-item">
          <span>🚚</span>
          <div>
            <h3>Fast Delivery</h3>
            <p>Groceries at your doorstep</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🥬</span>
          <div>
            <h3>Fresh Products</h3>
            <p>Freshness in every purchase</p>
          </div>
        </div>

        <div className="feature-item">
          <span>💰</span>
          <div>
            <h3>Best Prices</h3>
            <p>Quality at affordable prices</p>
          </div>
        </div>

        <div className="feature-item">
          <span>🛒</span>
          <div>
            <h3>Easy Shopping</h3>
            <p>Simple and convenient ordering</p>
          </div>
        </div>

      </section>

      {/* WELCOME SECTION */}
      <section className="welcome-section">

        <div className="welcome-image">

          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
            alt="Fresh healthy food"
          />

        </div>

        <div className="welcome-content">

          <span className="section-label">
            WELCOME TO FRESHZO
          </span>

          <h2>
            Your Daily Needs, One <span>Basket!</span>
          </h2>

          <p>
            FRESHZO makes grocery shopping simple and convenient.
            Explore a wide range of fresh vegetables, non-vegetarian
            products and everyday essentials in one place.
          </p>

          <ul>
            <li>✓ Fresh and quality products</li>
            <li>✓ Easy online shopping</li>
            <li>✓ Affordable prices</li>
            <li>✓ Convenient cart management</li>
          </ul>

          <Link
            to="/aboutus"
            className="primary-btn"
            onClick={handleKnowMore}
          >
            Discover More
          </Link>

        </div>

      </section>

      {/* SHOP BY CATEGORY */}
      <section className="category-section">

        <div className="section-heading">

          <span className="section-label">
            EXPLORE OUR STORE
          </span>

          <h2>Shop By Category</h2>

          <p>
            Everything you need for your everyday kitchen.
          </p>

        </div>

        <div className="category-grid">

          {/* VEGETABLES */}
          <div className="category-card">

            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600"
              alt="Fresh vegetables"
            />

            <div className="category-info">

              <h3>Fresh Vegetables</h3>

              <p>
                Healthy and fresh vegetables for your family.
              </p>

              <Link to="/veg">
                Explore Vegetables →
              </Link>

            </div>

          </div>

          {/* NON VEG */}
          <div className="category-card">

            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600"
              alt="Fresh meat"
            />

            <div className="category-info">

              <h3>Fresh Non-Veg</h3>

              <p>
                Quality meat and seafood for delicious meals.
              </p>

              <Link to="/nonveg">
                Explore Non-Veg →
              </Link>

            </div>

          </div>

          {/* CART */}
          <div className="category-card">

            <img
              src="https://images.unsplash.com/photo-1543168256-418811576931?w=600"
              alt="Grocery shopping basket"
            />

            <div className="category-info">

              <h3>My Shopping Cart</h3>

              <p>
                View your selected products and quantities.
              </p>

              <Link to="/cart">
                View My Cart →
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">

        <div className="section-heading">

          <span className="section-label">
            WHY FRESHZO?
          </span>

          <h2>Why Choose FRESHZO</h2>

          <p>
            We make your everyday grocery shopping easier.
          </p>

        </div>

        <div className="why-grid">

          <div className="why-card">
            <span>🌱</span>
            <h3>Fresh Quality</h3>
            <p>
              We focus on providing fresh and quality products.
            </p>
          </div>

          <div className="why-card">
            <span>⚡</span>
            <h3>Quick Shopping</h3>
            <p>
              Find your favourite products with easy navigation.
            </p>
          </div>

          <div className="why-card">
            <span>💳</span>
            <h3>Affordable Prices</h3>
            <p>
              Shop your daily essentials at reasonable prices.
            </p>
          </div>

          <div className="why-card">
            <span>❤️</span>
            <h3>Customer Care</h3>
            <p>
              Your satisfaction and convenience matter to us.
            </p>
          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">

        <div>

          <span>YOUR KITCHEN, OUR PRIORITY</span>

          <h2>Ready to Shop Fresh?</h2>

          <p>
            Explore fresh products and fill your basket with happiness.
          </p>

          <Link
            to="/veg"
            className="cta-btn"
            onClick={handleShopNow}
          >
            Start Shopping →
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div className="footer-content">

          <div className="footer-brand">

            <h2>
              FRESHZO<span>.</span>
            </h2>

            <p>Freshness at Your Doorstep</p>

            <p>
              Your everyday grocery shopping partner.
            </p>

          </div>

          <div className="footer-links">

            <h3>Quick Links</h3>

            <Link to="/home">Home</Link>
            <Link to="/veg">Vegetables</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/aboutus">About Us</Link>
            <Link to="/cart">My Cart</Link>

          </div>

          <div className="footer-contact">

            <h3>Contact Us</h3>

            <p>📧 support@freshzo.com</p>
            <p>📞 Customer Support</p>
            <p>📍 Hyderabad, Telangana</p>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} FRESHZO. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;
