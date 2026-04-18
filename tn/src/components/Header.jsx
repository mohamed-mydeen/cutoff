import React from 'react';
import { Moon, Sun, Languages, Calculator, Building2, Bookmark, Sparkles } from 'lucide-react';

const Header = ({ darkMode, setDarkMode, lang, setLang, activeTab, setActiveTab }) => {
  return (
    <header className="bg-white/80 dark:bg-tn-dark-card/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center justify-between w-full md:w-auto">
          <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-tn-primary to-purple-600">
            {lang === 'en' ? 'CollegeGenius' : 'கல்லூரி ஜீனியஸ்'}
          </span>
          
          {/* Mobile Theme/Lang Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1 text-gray-700 dark:text-gray-300"
            >
              <Languages size={18} />
              <span className="text-xs font-medium uppercase">{lang}</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        {/* Navigation Tabs - Scrollable on Mobile */}
        <div className="w-full md:w-auto overflow-x-auto no-scrollbar py-1">
          <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit mx-auto md:mx-0 min-w-max">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'calculator'
                ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Calculator size={16} /> {lang === 'en' ? 'Calculator' : 'கணக்கிடு'}
          </button>
          <button
            onClick={() => setActiveTab('colleges')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'colleges'
                ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Building2 size={16} /> {lang === 'en' ? 'Colleges' : 'கல்லூரிகள்'}
          </button>
          <button
            onClick={() => setActiveTab('shortlist')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'shortlist'
                ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Bookmark size={16} /> {lang === 'en' ? 'Shortlist' : 'பட்டியல்'}
          </button>
          <button
            onClick={() => setActiveTab('toolkit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'toolkit'
                ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Sparkles size={16} /> {lang === 'en' ? 'Toolkit' : 'கருவி'}
          </button>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1 text-gray-700 dark:text-gray-300"
            title="Toggle Language"
          >
            <Languages size={20} />
            <span className="text-sm font-medium uppercase">{lang}</span>
          </button>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
            title="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
