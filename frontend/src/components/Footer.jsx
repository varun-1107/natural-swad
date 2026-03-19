// src/components/Footer.jsx

import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <div className="footer-brand-name">Natural Swad</div>
            <div className="footer-tagline kannada-text">
              ಪ್ರತಿ ರುಚಿಯಲ್ಲೂ ಸಂಪ್ರದಾಯ
            </div>
            <p
              style={{
                marginTop: "1rem",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.5)",
                lineHeight: "1.8",
                maxWidth: "300px",
              }}
            >
              Bringing authentic homemade spice blends from our kitchen to your
              home. Made with love and tradition.
            </p>
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}>
              📞 WhatsApp:{" "}
              <a
                href="https://wa.me/916361639804"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#25d366" }}
              >
                +91 6361639804
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">Our Products</Link>
              </li>
              <li>
                <Link to="/order">Place Order</Link>
              </li>
              <li>
                <Link to="/admin">Admin Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <div className="footer-heading">Products</div>
            <ul className="footer-links">
              <li>
                <Link to="/products">Garam Masala</Link>
              </li>
              <li>
                <span style={{ color: "rgba(255,255,255,0.4)" }}>
                  More coming soon...
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Natural Swad. All rights reserved. Made with 🌶️ &
            ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
