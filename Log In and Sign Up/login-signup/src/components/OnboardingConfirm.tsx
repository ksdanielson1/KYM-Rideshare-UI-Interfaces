import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.ts';

const OnboardingConfirm: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = async () => {
    setError('');
    setIsLoading(true);

    const result = await authService.completeOnboarding();
    if (result.success) {
      navigate('/home');
    } else {
      setError(result.error || 'Failed to complete onboarding');
    }

    setIsLoading(false);
  };

  return (
    <div className="screen">
      <h2>You're on the right path</h2>
      <p>Welcome to the app!</p>
      <button
        className="button button-primary"
        onClick={handleComplete}
        disabled={isLoading}
      >
        {isLoading ? 'Completing...' : 'Get Started'}
      </button>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default OnboardingConfirm;