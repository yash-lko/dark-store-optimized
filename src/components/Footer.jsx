import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🛍️ DarkStore</h4>
          <p>Your one-stop shop for the latest products, premium quality, and unbeatable prices.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@darkstore.com</p>
          <p>Phone: +123 456 7890</p>
          <p>Follow us: 🔵 🐦 📸</p>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} DarkStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
