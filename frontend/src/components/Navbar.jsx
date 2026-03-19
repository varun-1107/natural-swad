// src/components/Navbar.jsx
// Top navigation bar for Natural Swad

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner">

          {/* Brand / Logo */}
          <Link to="/" className="navbar-brand">

            {/* N.S. Text Logo */}
            <div style={{
              width: "52px",
              height: "52px",
              borderRadius: "var(--radius-md)",
              background: "linear-gradient(135deg, var(--color-saffron), var(--color-saffron-dark))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontSize: "1.3rem",
              fontWeight: "700",
              color: "white",
              letterSpacing: "0.05em",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              flexShrink: 0,
            }}>
              N.S.
            </div>

            <div>
              <div className="navbar-title">Natural Swad</div>
              <div className="navbar-tagline kannada-text">
                ಪ್ರತಿ ರುಚಿಯಲ್ಲೂ ಸಂಪ್ರದಾಯ
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
            <li>
              <Link
                to="/"
                className={isActive("/") ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className={isActive("/products") ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/order"
                className={isActive("/order") ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Order Now
              </Link>
            </li>
          </ul>

          {/* Hamburger Menu for Mobile */}
          <div
            className="navbar-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;