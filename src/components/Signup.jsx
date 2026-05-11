import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading('please wait....');
    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('password', password);

      const response = await axios.post(
        'https://francishyrax.alwaysdata.net/api/signup',
        formData
      );

      setSuccess(response.data.success);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          {/* LEFT SECTION - Description */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="auth-description">
              <h1 className="display-4 fw-bold mb-4">Join Fergus Motors</h1>
              <p className="lead mb-4">
                Create your account to access premium car listings,
                manage your preferences, and enjoy exclusive deals.
              </p>
              <div className="auth-features">
                <div className="feature-item mb-3">
                  <i className="fas fa-car text-primary me-3"></i>
                  <span>Access to premium car inventory</span>
                </div>
                <div className="feature-item mb-3">
                  <i className="fas fa-heart text-primary me-3"></i>
                  <span>Save your favorite cars</span>
                </div>
                <div className="feature-item mb-3">
                  <i className="fas fa-bell text-primary me-3"></i>
                  <span>Get notified about new arrivals</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION - Form */}
          <div className="col-lg-6">
            <div className="auth-form-container">
              <div className="auth-form-card">
                <h2 className="text-center mb-4">SIGN-UP</h2>

                {loading && <div className="alert alert-info">{loading}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Enter username"
                      className="form-control form-control-lg"
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="email"
                      placeholder="Enter email"
                      className="form-control form-control-lg"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="tel"
                      placeholder="Enter phone number (+254xxxxxxxxx)"
                      className="form-control form-control-lg"
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="password"
                      placeholder="Password"
                      className="form-control form-control-lg"
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100 btn-lg mb-3">
                    Sign Up
                  </button>
                </form>

                <div className="text-center">
                  <Link to="/signin" className="text-decoration-none">
                    <b>Already have an account? Sign In</b>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
