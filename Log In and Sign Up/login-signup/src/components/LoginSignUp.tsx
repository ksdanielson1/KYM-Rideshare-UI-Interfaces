import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.ts';

const LoginSignUp: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Environment variables
  const authMode = process.env.REACT_APP_AUTH_MODE || 'password';
  const googleEnabled = process.env.REACT_APP_AUTH_PROVIDER_GOOGLE_ENABLED === 'true';
  const appleEnabled = process.env.REACT_APP_AUTH_PROVIDER_APPLE_ENABLED === 'true';

  const handleEmail = async () => {
    if (!email) {
      setError('Email is required');
      return;
    }

    setError('');
    setIsLoading(true);

    if (authMode === 'magic') {
      const result = await authService.sendMagicLink(email);
      if (result.success) {
        setError('Check your email for the magic link!');
      } else {
        setError(result.error || 'Failed to send magic link');
      }
    } else {
      setShowPasswordFields(true);
    }

    setIsLoading(false);
  };

  const handleRegister = async () => {
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    setError('');
    setIsLoading(true);

    const result = await authService.register(email, password);
    if (result.success) {
      setError('Registration successful! Please check your email for verification.');
      setShowPasswordFields(false);
    } else {
      setError(result.error || 'Registration failed');
    }

    setIsLoading(false);
  };

  const handleGoogle = async () => {
    if (!googleEnabled) return;

    setError('');
    setIsLoading(true);

    // Simulate OAuth flow
    const result = await authService.exchangeOAuth('google', 'fake_google_token');
    if (result.success) {
      navigateToNext();
    } else {
      setError(result.error || 'Google authentication failed');
    }

    setIsLoading(false);
  };

  const handleApple = async () => {
    if (!appleEnabled) return;

    setError('');
    setIsLoading(true);

    // Simulate OAuth flow
    const result = await authService.exchangeOAuth('apple', 'fake_apple_token');
    if (result.success) {
      navigateToNext();
    } else {
      setError(result.error || 'Apple authentication failed');
    }

    setIsLoading(false);
  };

  const navigateToNext = () => {
    const { user } = authService.getAuthState();
    if (!user?.persona) {
      navigate('/persona');
    } else {
      navigate('/home');
    }
  };

  const retryLastAction = () => {
    setError('');
    // Could implement retry logic here
  };

  return (
    <div className="screen">
      <h2>Welcome</h2>

      <button
        className="button button-secondary"
        onClick={handleEmail}
        disabled={isLoading}
      >
        Continue with Email
      </button>

      <div className="tooltip">
        <button
          className="button button-primary"
          onClick={handleGoogle}
          disabled={!googleEnabled || isLoading}
        >
          Continue with Google
        </button>
        {!googleEnabled && (
          <span className="tooltip-text">Coming soon</span>
        )}
      </div>

      <div className="tooltip">
        <button
          className="button button-primary"
          onClick={handleApple}
          disabled={!appleEnabled || isLoading}
        >
          Continue with Apple
        </button>
        {!appleEnabled && (
          <span className="tooltip-text">Coming soon</span>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
          {error.includes('failed') && (
            <button
              onClick={retryLastAction}
              style={{
                marginLeft: '8px',
                background: 'none',
                border: 'none',
                color: '#dc3545',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          )}
        </div>
      )}

      {showPasswordFields && (
        <div style={{ marginTop: '20px' }}>
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
          <button
            className="button button-primary"
            onClick={handleRegister}
            disabled={isLoading}
          >
            Sign Up
          </button>
        </div>
      )}
    </div>
  );
};

export default LoginSignUp;