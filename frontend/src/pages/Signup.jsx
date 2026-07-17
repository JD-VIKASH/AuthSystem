import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // On page load, check if the user is already authenticated
  // and trigger the CSRF cookie setup (as the user endpoint is decorated with @ensure_csrf_cookie)
  useEffect(() => {
    api.get('user/')
      .then((response) => {
        if (response.data.authenticated) {
          navigate('/dashboard');
        }
      })
      .catch((err) => {
        console.error("Authentication check failed", err);
      });
  }, [navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Client-side validations
    if (!username.trim()) {
      setError('Username cannot be empty.');
      return;
    }
    if (!password) {
      setError('Password cannot be empty.');
      return;
    }
    if (!confirmPassword) {
      setError('Confirm Password cannot be empty.');
      return;
    }
    if (!email.trim()) {
      setError('Email ID cannot be empty.');
      return;
    }
    if (!address.trim()) {
      setError('Address cannot be empty.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const response = await api.post('signup/', {
        username,
        password,
        confirm_password: confirmPassword,
        email,
        address
      });

      if (response.status === 201 || response.data.message === "User created successfully") {
        setSuccess('User created successfully');
        // Automatically redirect to Login after 1.5 seconds
        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Failed to create account. Please try again.');
      }
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Signup</h2>

      {error && <div className="alert-message">{error}</div>}
      {success && <div className="alert-message">{success}</div>}

      <form onSubmit={handleSignup}>
        <div className="form-group">
          <label className="form-label" htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email ID</label>
          <input
            id="email"
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            className="form-input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            className="form-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary" id="signup-button">
            Create Account
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            id="login-redirect-button"
            onClick={() => navigate('/')}
          >
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
