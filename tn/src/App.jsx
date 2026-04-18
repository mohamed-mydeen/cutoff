import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import StreamCalculator from './components/calculators/StreamCalculator';
import CollegeList from './components/CollegeList';
import MyShortlist from './components/MyShortlist';
import SplashScreen from './components/SplashScreen';
import SuccessToolkit from './components/SuccessToolkit';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState('en');
  const [calcConfig, setCalcConfig] = useState(null);
  const [activeTab, setActiveTab] = useState('calculator'); // 'calculator' | 'colleges' | 'toolkit'
  const [initialCategory, setInitialCategory] = useState('engineering'); // 'engineering' | 'arts'
  const [showSplash, setShowSplash] = useState(true);

  // Initialize theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Splash Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleStartCalc = (config) => {
    setCalcConfig(config);
  };

  const handleBack = () => {
    setCalcConfig(null);
  };

  const handleFindColleges = (category) => {
    setInitialCategory(category);
    setActiveTab('colleges');
  };

  const renderContent = () => {
    if (activeTab === 'colleges') {
      return <CollegeList initialCategory={initialCategory} />;
    }
    if (activeTab === 'shortlist') {
      return <MyShortlist />;
    }
    if (activeTab === 'toolkit') {
      return <SuccessToolkit />;
    }
    
    // Calculator view
    if (!calcConfig) {
      return <Home onStart={handleStartCalc} />;
    } else {
      return <StreamCalculator config={calcConfig} onBack={handleBack} onFindColleges={handleFindColleges} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      <Header 
        darkMode={darkMode} setDarkMode={setDarkMode} 
        lang={lang} setLang={setLang}
        activeTab={activeTab} setActiveTab={setActiveTab}
      />
      
      <main className="flex-grow flex flex-col pt-4 md:pt-8 px-4 sm:px-6 lg:px-8">
        {renderContent()}
      </main>

      <Footer />
      
      {showSplash && <SplashScreen />}
    </div>
  );
}

export default App;
