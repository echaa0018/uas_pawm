import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Homepage } from './components/Homepage';
import { SimulationDetailPage } from './components/SimulationDetailPage';
import { UserProfile } from './components/UserProfile';
import { AuthModal } from './components/AuthModal';
import { SaveExperimentModal } from './components/SaveExperimentModal';

type Page = 'home' | 'detail';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSimulation, setSelectedSimulation] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handleSimulationClick = (simulation: any) => {
    setSelectedSimulation(simulation);
    setCurrentPage('detail');
  };

  const handleBackToHome = () => {
    // Show save modal when leaving simulation
    if (currentPage === 'detail') {
      setShowSaveModal(true);
    } else {
      setCurrentPage('home');
      setSelectedSimulation(null);
    }
  };

  const handleConfirmNavigation = () => {
    setShowSaveModal(false);
    setCurrentPage('home');
    setSelectedSimulation(null);
  };

  const handleProfileClick = () => {
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
  };

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header 
        isLoggedIn={isLoggedIn}
        onProfileClick={handleProfileClick}
        onLogoClick={handleBackToHome}
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
        onSignOut={handleSignOut}
      />
      
      <div className="flex-1">
        {currentPage === 'home' && (
          <Homepage onSimulationClick={handleSimulationClick} />
        )}
        
        {currentPage === 'detail' && selectedSimulation && (
          <SimulationDetailPage 
            simulation={selectedSimulation}
            onBack={handleBackToHome}
          />
        )}
      </div>

      <Footer />

      {/* User Profile Modal */}
      {showProfile && (
        <UserProfile onClose={handleCloseProfile} />
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal 
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onSwitchMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
        />
      )}

      {/* Save Experiment Modal */}
      {showSaveModal && (
        <SaveExperimentModal
          onSave={() => {
            // Save logic here
            handleConfirmNavigation();
          }}
          onDiscard={handleConfirmNavigation}
          onCancel={() => setShowSaveModal(false)}
        />
      )}
    </div>
  );
}

export default App;
