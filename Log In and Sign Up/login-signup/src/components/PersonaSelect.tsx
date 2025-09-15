import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.ts';

const personas = [
  { id: 'urban_explorer', name: 'Urban Explorer', description: 'Discover city hidden gems' },
  { id: 'community_connector', name: 'Community Connector', description: 'Connect with local events' },
  { id: 'legacy_rider', name: 'Legacy Rider', description: 'Preserve transportation history' },
];

const PersonaSelect: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    if (!selectedPersona) {
      setError('Please select a persona');
      return;
    }

    setError('');
    setIsLoading(true);

    const result = await authService.updatePersona(selectedPersona);
    if (result.success) {
      navigate('/confirm');
    } else {
      setError(result.error || 'Failed to update persona');
    }

    setIsLoading(false);
  };

  return (
    <div className="screen">
      <h2>Choose Your Flow</h2>
      {personas.map((persona) => (
        <div
          key={persona.id}
          className={`card ${selectedPersona === persona.id ? 'selected' : ''}`}
          onClick={() => setSelectedPersona(persona.id)}
        >
          <h3>{persona.name}</h3>
          <p>{persona.description}</p>
        </div>
      ))}
      <button
        className="button button-primary"
        onClick={handleNext}
        disabled={!selectedPersona || isLoading}
      >
        {isLoading ? 'Saving...' : 'Next'}
      </button>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default PersonaSelect;