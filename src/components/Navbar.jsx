import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <div>
      {/* Collapsible Header with Car Image */}
      <div className="hero-section">
        <div className="hero-overlay">
          <nav className="navbar navbar-expand-lg navbar-dark">
            <div className="container">
              {/* Logo */}
              <NavLink className="navbar-brand" to="/">
                FERGUS MOTORS
              </NavLink>

              {/* Mobile Toggle */}
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navMenu"
                aria-controls="navMenu"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>

              {/* Collapsible Menu */}
              <div className="collapse navbar-collapse" id="navMenu">
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item">
                    <NavLink
                      to="/"
                      end
                      className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      Home
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/signin"
                      className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      Sign-In
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/signup"
                      className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      Sign-Up
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/aboutus"
                      className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`
                      }
                    >
                      About Us
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/cart"
                      className={({ isActive }) =>
                        `nav-link position-relative ${isActive ? 'active' : ''}`
                      }
                    >
                      <i className="fas fa-shopping-cart me-1"></i>
                      Cart
                      {cartCount > 0 && (
                        <span className="badge bg-warning text-dark position-absolute top-0 start-100 translate-middle">
                          {cartCount}
                        </span>
                      )}
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="hero-content">
            <h1>FERGUS MOTORS</h1>
            <p>Premium Cars. Trusted Deals. Unmatched Performance.</p>
            <NavLink to="/" className="btn btn-custom">
              Browse Cars
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
