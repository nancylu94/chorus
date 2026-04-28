import { useState, useEffect } from 'react';
import { PersonaId } from './data/personas';
import Onboarding from './components/Onboarding';
import Settings from './components/Settings';
import Feed from './components/Feed';

type Screen = 'onboarding' | 'settings' | 'feed';

export default function App() {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [activePersona, setActivePersona] = useState<PersonaId>('denise');
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(d => !d);

  const handleOnboardingComplete = (chosenPersona: PersonaId) => {
    setActivePersona(chosenPersona);
    setScreen('settings');
  };

  if (screen === 'onboarding') {
    return (
      <Onboarding
        onComplete={handleOnboardingComplete}
        darkMode={darkMode}
      />
    );
  }

  if (screen === 'settings') {
    return (
      <Settings
        activePersona={activePersona}
        onEnterFeed={() => setScreen('feed')}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <Feed
      activePersona={activePersona}
      setActivePersona={setActivePersona}
      darkMode={darkMode}
      toggleDarkMode={toggleDarkMode}
    />
  );
}
