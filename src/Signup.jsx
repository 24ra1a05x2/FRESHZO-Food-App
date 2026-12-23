
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Signup.css";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // SIGNUP FUNCTION
  const handleSignup = (e) => {

    e.preventDefault();

    const {
      name,
      email,
      phone,
      password,
      confirmPassword
    } = formData;

    // EMPTY FIELD VALIDATION
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {

      toast.warning("Please fill all the fields!", {
        autoClose: 5000
      });

      return;
    }

    // NAME VALIDATION
    if (name.trim().length < 3) {

      toast.warning("Name must contain at least 3 characters!", {
        autoClose: 5000
      });

      return;
    }

    // EMAIL VALIDATION
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

      toast.error("Please enter a valid email address!", {
        autoClose: 5000
      });

      return;
    }

    // PHONE VALIDATION
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

      toast.error("Please enter a valid 10-digit mobile number!", {
        autoClose: 5000
      });

      return;
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {

      toast.warning("Password must contain at least 6 characters!", {
        autoClose: 5000
      });

      return;
    }

    // CONFIRM PASSWORD VALIDATION
    if (password !== confirmPassword) {

      toast.error("Passwords do not match!", {
        autoClose: 5000
      });

      return;
    }

    // DEMO SIGNUP SUCCESS
    toast.success("Account created successfully! Welcome to FRESHZO 🎉", {
      autoClose: 5000
    });

    setTimeout(() => {
      navigate("/login");
    }, 1500);

  };

  return (

    <div className="signup-page">

      <div className="signup-container">

        {/* LEFT SIDE */}
        <div className="signup-left">

          <div className="signup-brand">

            <h1>
              FRESHZO<span>.</span>
            </h1>

            <p>FRESHNESS AT YOUR DOORSTEP</p>

          </div>

          <div className="signup-welcome">

            <h2>
              Join FRESHZO,
              <br />
              Eat Fresh!
            </h2>

            <p>
              Create your account and enjoy fresh vegetables,
              quality meat and daily groceries delivered
              directly to your doorstep.
            </p>

            <div className="signup-features">

              <p>🥬 Fresh and Quality Products</p>

              <p>🚚 Fast Home Delivery</p>

              <p>💰 Affordable Prices</p>

              <p>🛒 Easy Online Shopping</p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="signup-right">

          <div className="signup-form-wrapper">

            <div className="signup-icon">
              🛒
            </div>

            <h2>Create Account</h2>

            <p className="signup-subtitle">
              Join FRESHZO and start shopping!
            </p>

            <form onSubmit={handleSignup}>

              {/* FULL NAME */}
              <div className="signup-input-group">

                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>

              {/* EMAIL */}
              <div className="signup-input-group">

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {/* PHONE */}
              <div className="signup-input-group">

                <label>Mobile Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>

              {/* PASSWORD */}
              <div className="signup-input-group">

                <label>Password</label>

                <div className="signup-password-input">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="signup-show-btn"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* CONFIRM PASSWORD */}
              <div className="signup-input-group">

                <label>Confirm Password</label>

                <div className="signup-password-input">

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="signup-show-btn"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* SIGNUP BUTTON */}
              <button
                type="submit"
                className="signup-btn"
              >
                Create Account
              </button>

            </form>

            {/* LOGIN LINK */}
            <p className="signup-login-text">

              Already have an account?

              {" "}

              <Link to="/login">
                Login
              </Link>

            </p>

            {/* HOME LINK */}
            <Link
              to="/home"
              className="signup-back-home"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Signup;
