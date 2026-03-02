import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login({ setIsAuth }) {
  const [username, setUsername]       = useState('');
  const [password, setPassword]       = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]             = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // hardcoded creds for now, would normally hit an auth endpoint
    if (username === 'testuser' && password === 'Test123') {
      setIsAuth(true);
      navigate('/list');
    } else {
      setError('Invalid credentials');
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <h1 className="login-title">Sign in</h1>
        <p className="login-subtitle">Welcome back to Employee Portal</p>

        <form onSubmit={handleSubmit} noValidate>

          <div className="login-field">
            <label className="login-label" htmlFor="username">Username</label>
            <input
              id="username"
              className="login-input"
              type="text"
              placeholder="Enter username"
              value={username}
              autoComplete="username"
              onChange={(e) => { setUsername(e.target.value); setError(''); }}
            />
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="password">Password</label>
            <div className="input-wrap">
              <input
                id="password"
                className="login-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                autoComplete="current-password"
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
              />
              <button
                type="button"
                className="toggle-btn"
                tabIndex={-1}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="login-extras">
            <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>Forgot password?</a>
          </div>

          <button
            type="submit"
            className="login-submit"
            disabled={!username || !password}
          >
            Sign in
          </button>

          {error && <span className="login-error">{error}</span>}

        </form>

        <div className="login-footer">
          <span className="footer-text">Don't have an account?</span>
          <button className="register-btn" onClick={(e) => e.preventDefault()}>Register</button>
        </div>
      </div>
    </div>
  );
}
