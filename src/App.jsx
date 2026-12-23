
import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./Nonveg";
import AboutUs from "./Aboutus";
import Cart from "./Cart";
import Login from "./Login";
import Signup from "./Signup";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

function App() {

  const cartItems = useSelector(
    globalState => globalState.cart?.items || []
  );

  return (

    <BrowserRouter>

      <div className="app-container">

        {/* NAVBAR */}

        <nav className="navbar">

          {/* COMPANY LOGO */}

          <Link to="/home" className="company-logo">

            <h1>
              FRESHZO<span>.</span>
            </h1>

            <p>FRESHNESS AT YOUR DOORSTEP</p>

          </Link>

          {/* NAVIGATION MENU */}

          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span>🏠</span>
              Home
            </Link>

            <Link to="/veg" className="nav-link">
              <span>🥗</span>
              Veg
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span>🍗</span>
              Non-Veg
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span>ℹ️</span>
              About Us
            </Link>

            <Link to="/cart" className="nav-link">
              <span>🛒</span>
              Cart

              <span className="cart-count">
                {cartItems.length}
              </span>

            </Link>

            {/* LOGIN BUTTON */}

            <Link
              to="/login"
              className="login-nav-btn"
            >
              Login
            </Link>

            {/* SIGNUP BUTTON */}

            <Link
              to="/signup"
              className="signup-nav-btn"
            >
              Sign Up
            </Link>

          </div>

        </nav>

        {/* PAGE CONTENT */}

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/veg"
              element={<Veg />}
            />

            <Route
              path="/nonveg"
              element={<NonVeg />}
            />

            <Route
              path="/aboutus"
              element={<AboutUs />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />

            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />

          </Routes>

        </main>

        {/* GLOBAL TOASTIFY */}

        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover={false}
          draggable
          theme="colored"
        />

      </div>

    </BrowserRouter>

  );

}

export default App;
