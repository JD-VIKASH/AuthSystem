import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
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

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!username.trim()) {
      setError('Username cannot be empty.');
      return;
    }
    if (!password) {
      setError('Password cannot be empty.');
      return;
    }

    setLoading(false);
    try {
      const response = await api.post('login/', { username, password });
      if (response.data.message === "Login successful" || response.status === 200) {
        navigate('/dashboard');
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Invalid username or password');
      }
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Login</h2>
      
      {error && <div className="alert-message">{error}</div>}

      <form onSubmit={handleLogin}>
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
          <label className="form-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary" id="login-button">
            Login
          </button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            id="signup-redirect-button"
            onClick={() => navigate('/signup')}
          >
            Signup
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
