import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#1b5e20"
          />
        </svg>
      </div>

      <div className="footer-body">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🌿</span>
              <span>FarmFreshly</span>
            </div>
            <p className="footer-tagline">Fresh from Farm to Home</p>
            <p className="footer-about">
              Connecting farmers directly to your kitchen — because fresh food
              shouldn't travel through a hundred hands.
            </p>
            <div className="footer-socials">
              {["🐦", "📸", "📘", "▶️"].map((icon, i) => (
                <a key={i} href="#" className="social-link" aria-label="Social link">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/shop?category=fruits">🍎 Fruits</Link></li>
              <li><Link to="/shop?category=vegetables">🥦 Vegetables</Link></li>
              <li><Link to="/shop?category=dairy">🥛 Dairy</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul>
              <li>📧 hello@farmfreshly.in</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Bangalore, India</li>
            </ul>
            <div className="footer-app-btns">
              <a href="#" className="app-btn">🍎 App Store</a>
              <a href="#" className="app-btn">🤖 Play Store</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 FarmFreshly. All rights reserved. Made with 💚 for farmers.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
