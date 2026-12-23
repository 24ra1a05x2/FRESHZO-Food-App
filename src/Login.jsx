
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {

    e.preventDefault();

    // EMPTY FIELD VALIDATION
    if (!email.trim() || !password.trim()) {

      toast.warning("Please enter email and password!", {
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

    // PASSWORD VALIDATION
    if (password.length < 6) {

      toast.warning("Password must contain at least 6 characters!", {
        autoClose: 5000
      });

      return;
    }

    // LOGIN SUCCESS DEMO
    toast.success("Login successful! Welcome to FRESHZO 🎉", {
      autoClose: 5000
    });

    setTimeout(() => {
      navigate("/home");
    }, 1500);

  };

  return (

    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}
        <div className="login-left">

          <div className="login-brand">

            <h1>
              FRESHZO<span>.</span>
            </h1>

            <p>FRESHNESS AT YOUR DOORSTEP</p>

          </div>

          <div className="login-welcome">

            <h2>
              Fresh Food,
              <br />
              Happy Life!
            </h2>

            <p>
              Welcome to FRESHZO. Shop fresh vegetables,
              quality meat and everyday groceries
              at affordable prices.
            </p>

            <div className="login-features">

              <p>🥬 Fresh and Quality Products</p>

              <p>🚚 Fast Home Delivery</p>

              <p>🛒 Easy Online Shopping</p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">

          <div className="login-form-wrapper">

            <div className="login-icon">
              🛒
            </div>

            <h2>Welcome Back!</h2>

            <p className="login-subtitle">
              Login to your FRESHZO account
            </p>

            <form onSubmit={handleLogin}>

              {/* EMAIL */}
              <div className="login-input-group">

                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

              {/* PASSWORD */}
              <div className="login-input-group">

                <label>Password</label>

                <div className="password-input">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="show-password-btn"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="login-btn"
              >
                Login
              </button>

            </form>

            <div className="login-divider">
              <span>Welcome to FRESHZO</span>
            </div>

            {/* SIGNUP LINK */}
            <p className="signup-text">

              Don't have an account?

              {" "}

              <Link to="/signup">
                Sign Up
              </Link>

            </p>

            <Link
              to="/home"
              className="back-home"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;
