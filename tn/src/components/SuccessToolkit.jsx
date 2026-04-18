import React, { useState } from 'react';
import { Calculator, Trophy, GraduationCap, BookOpen, Target, Sparkles, ChevronRight, LayoutDashboard } from 'lucide-react';
import GpaCalculator from './calculators/GpaCalculator';
import PlacementPrep from './PlacementPrep';
import PlacementRoadmap from './PlacementRoadmap';

const SuccessToolkit = () => {
  const [activeTool, setActiveTool] = useState('dashboard');

  const tools = [
    {
      id: 'gpa',
      title: 'GPA Calculator',
      desc: 'Calculate Semester SGPA and Overall CGPA (Regulation 2021).',
      icon: <Calculator className="text-blue-500" />,
      color: 'blue'
    },
    {
      id: 'placement_prep',
      title: 'Placement Prep Hub',
      desc: 'Master Aptitude topics and perfect your Interview answers.',
      icon: <Target className="text-orange-500" />,
      color: 'orange'
    },
    {
      id: 'roadmap',
      title: 'Placement Roadmap',
      desc: 'Strategic 4-year success blueprint for your career role.',
      icon: <Trophy className="text-purple-500" />,
      color: 'purple'
    }
  ];

  const renderTool = () => {
    switch (activeTool) {
      case 'gpa': return <GpaCalculator onBack={() => setActiveTool('dashboard')} />;
      case 'placement_prep': return <PlacementPrep onBack={() => setActiveTool('dashboard')} />;
      case 'roadmap': return <div className="fixed inset-0 z-[150]"><PlacementRoadmap onClose={() => setActiveTool('dashboard')} /></div>;
      default: return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {tools.map(tool => (
            <button 
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className="card p-5 md:p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all border-b-4 border-b-transparent hover:border-b-tn-primary"
            >
              <div className={`p-4 rounded-2xl bg-gray-100 dark:bg-gray-800 mb-6 group-hover:scale-110 transition-transform`}>
                {React.cloneElement(tool.icon, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{tool.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                {tool.desc}
              </p>
              <div className="mt-auto flex items-center gap-2 text-tn-primary font-bold text-sm">
                Open Tool <ChevronRight size={16} />
              </div>
            </button>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto p-2 sm:p-8 flex flex-col h-full">
      <div className="mb-10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             {activeTool === 'dashboard' ? 'Student Success Toolkit' : 'Back to Toolkit'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Everything you need for your 4-year journey in one place.
          </p>
        </div>
        
        {activeTool !== 'dashboard' && (
          <button 
            onClick={() => setActiveTool('dashboard')}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            <LayoutDashboard size={16} /> Dashboard
          </button>
        )}
      </div>

      {renderTool()}
    </div>
  );
};

export default SuccessToolkit;
