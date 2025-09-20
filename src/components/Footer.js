import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-graduation-cap"></i>
              <span>Srijan Academy</span>
            </div>
            <p>Your Path to Success Starts Here</p>
            <div className="social-links">
              <a href="https://facebook.com/srijanacademy" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://instagram.com/srijanacademy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://twitter.com/srijanacademy" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <p>
                <i className="fas fa-map-marker-alt"></i>
                Above Chhattisgarh Rajya Gramin Bank, Balconagar, Korba, Chhattisgarh
              </p>
              <p>
                <i className="fas fa-phone"></i>
                <a href="tel:8252184647">8252184647</a>
              </p>
              <p>
                <i className="fas fa-envelope"></i>
                <a href="mailto:info@srijanacademy.com">info@srijanacademy.com</a>
              </p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Srijan Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
