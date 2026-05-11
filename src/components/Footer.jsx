import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-5">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">About Us</h5>
            <p>
              We provide high-quality services and solutions to help your business grow.
              Our focus is on innovation, reliability, and customer satisfaction.
            </p>

            <div className="social-icons">
              <a href="https://www.facebook.com/fergusmotors" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="social-link whatsapp">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="https://www.youtube.com/@fergusmotors" target="_blank" rel="noopener noreferrer" className="social-link youtube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h5 className="text-warning mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/signin" className="footer-link">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="footer-link">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="text-warning mb-3">Contact</h5>
            <p>Nairobi, Kenya</p>
            <p>fergusmotors@gmail.com</p>
            <p>+254 700 000000</p>
          </div>
        </div>

        <hr className="my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0">© 2026 Fergus Motors. All rights reserved.</p>
          <div className="footer-copy text-muted">
            Trusted car dealer for modern buyers.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
