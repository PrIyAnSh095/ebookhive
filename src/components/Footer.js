import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <img src="/logow.png" alt="Logo" className="logo" />
        <div className="footer-links">
          <div className="site-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="social-media">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          </div>
          <div className="footer-address">
            <p><FaMapMarkerAlt /> 123 Street, City, Country</p>
            <p><FaPhone /> +1234567890</p>
            <p><FaEnvelope /> info@example.com</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <hr />
        <p>&copy; 2024 Ebook Website</p>
      </div>
    </footer>
  );
};

export default Footer;
