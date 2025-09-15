import React from 'react';
import { authService } from '../services/auth.ts';

const Home: React.FC = () => {
  const { user } = authService.getAuthState();

  return (
    <div className="screen">
      <h2>Welcome Home!</h2>
      <p>User: {user?.email}</p>
      <p>Persona: {user?.persona}</p>
      <button
        className="button button-secondary"
        onClick={() => authService.logout()}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;