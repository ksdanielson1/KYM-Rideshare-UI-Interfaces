import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.ts';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { hasSession, hasPersona } = await authService.checkAuth();
      if (hasSession) {
        if (hasPersona) {
          navigate('/home');
        } else {
          navigate('/persona');
        }
      } else {
        navigate('/login');
      }
    };

    // Simulate loading time
    setTimeout(checkAuth, 2000);
  }, [navigate]);

  return (
    <div className="screen">
      <h1>App Logo</h1>
      <p>Loading...</p>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid #e1e5e9',
          borderTop: '4px solid var(--navy)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto'
        }}></div>
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Splash;