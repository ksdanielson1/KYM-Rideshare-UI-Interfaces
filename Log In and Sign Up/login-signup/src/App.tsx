import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Splash from './components/Splash.tsx';
import LoginSignUp from './components/LoginSignUp.tsx';
import PersonaSelect from './components/PersonaSelect.tsx';
import OnboardingConfirm from './components/OnboardingConfirm.tsx';
import Home from './components/Home.tsx';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<LoginSignUp />} />
          <Route path="/persona" element={<PersonaSelect />} />
          <Route path="/confirm" element={<OnboardingConfirm />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;