import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSignin = async (e) => {
    e.preventDefault();
    setLoading('Please wait...');
    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);

      const response = await axios.post(
        'https://francishyrax.alwaysdata.net/api/signin',
        formData
      );

      if (response.data.user) {
        setSuccess(response.data.message);
        setLoading('');
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          {/* LEFT SECTION - Description */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="auth-description">
              <h1 className="display-4 fw-bold mb-4">Welcome Back</h1>
              <p className="lead mb-4">
                Log in to access your dashboard, manage your account,
                and explore amazing features.
              </p>
              <div className="auth-features">
                <div className="feature-item mb-3">
                  <i className="fas fa-car text-primary me-3"></i>
                  <span>Browse our premium car collection</span>
                </div>
                <div className="feature-item mb-3">
                  <i className="fas fa-user-check text-primary me-3"></i>
                  <span>Manage your account and preferences</span>
                </div>
                <div className="feature-item mb-3">
                  <i className="fas fa-shopping-cart text-primary me-3"></i>
                  <span>Easy and secure car purchasing</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION - Form */}
          <div className="col-lg-6">
            <div className="auth-form-container">
              <div className="auth-form-card">
                <h2 className="text-center mb-4">SIGN-IN</h2>

                {loading && <div className="alert alert-info">{loading}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <form onSubmit={handleSignin}>
                  <div className="mb-3">
                    <input
                      type="email"
                      placeholder="Email"
                      className="form-control form-control-lg"
                      onChange={(e) => setEmail(e.target.value)}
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

                  <div className="text-center mb-3">
                    <span className="text-muted">----OR----</span>
                  </div>

                  <div className="mb-3">
                    <button
                      className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
                      onClick={() => window.location.href = 'https://accounts.google.com/'}
                      type="button"
                    >
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                        width="20"
                        alt="Google"
                      />
                      Sign in with Google
                    </button>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 btn-lg mb-3">
                    Sign In
                  </button>
                </form>

                <div className="text-center">
                  <Link to="/signup" className="text-decoration-none">
                    <b>Don't have an account yet..? Sign Up</b>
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

export default Signin;
