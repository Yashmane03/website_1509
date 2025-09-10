import React, { useState } from 'react';
import LoginPopup from './components/LoginPopup';
import GuidelinesPopup from './components/GuidelinesPopup';
import HeroSection from './components/HeroSection';
import TimerSection from './components/TimerSection';
import SurprisesSection from './components/SurprisesSection';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showMainContent, setShowMainContent] = useState(false);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsLoggedIn(true);
      setShowGuidelines(true);
    }
  };

  const handleGuidelinesClose = () => {
    setShowGuidelines(false);
    setShowMainContent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {!isLoggedIn && <LoginPopup onLogin={handleLogin} />}
      
      {showGuidelines && <GuidelinesPopup onClose={handleGuidelinesClose} />}
      
      {showMainContent && (
        <div className="pb-8">
          <HeroSection />
          <TimerSection />
          <SurprisesSection />
        </div>
      )}
      
      {!showMainContent && isLoggedIn && !showGuidelines && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
        </div>
      )}
    </div>
  );
}

export default App;