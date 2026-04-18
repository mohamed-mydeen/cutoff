import React, { useState } from 'react';
import { X, Trophy, ChevronRight, Briefcase, GraduationCap, Lightbulb, Target, Sparkles } from 'lucide-react';
import { PLACEMENT_ROADMAPS } from '../data/roadmaps';

const PlacementRoadmap = ({ onClose }) => {
  const [activeRole, setActiveRole] = useState('sde');
  const roleData = PLACEMENT_ROADMAPS[activeRole];

  const colors = {
    blue: "from-blue-500 to-indigo-600 border-blue-200 dark:border-blue-900",
    orange: "from-orange-400 to-red-500 border-orange-200 dark:border-orange-900",
    purple: "from-purple-500 to-pink-600 border-purple-200 dark:border-purple-900"
  };

  const textColors = {
    blue: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20",
    orange: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20",
    purple: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20"
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-tn-dark-card w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-800 transform animate-slide-up">
        
        {/* Header Section */}
        <div className={`p-6 bg-gradient-to-r ${colors[roleData.color]} text-white relative`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-all"
          >
            <X size={24} />
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="animate-bounce" size={28} />
            <h2 className="text-2xl font-bold">Career & Placement Blueprint</h2>
          </div>
          <p className="opacity-90 text-sm max-w-xl">
            A comprehensive year-by-year success roadmap tailored for your professional journey.
          </p>
        </div>

        {/* Role Selection Tabs */}
        <div className="flex overflow-x-auto p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 gap-3 scrollbar-hide">
          {Object.keys(PLACEMENT_ROADMAPS).map((key) => {
            const data = PLACEMENT_ROADMAPS[key];
            const isActive = activeRole === key;
            return (
              <button
                key={key}
                onClick={() => setActiveRole(key)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                  isActive 
                    ? `bg-white dark:bg-gray-700 shadow-lg border-2 border-${data.color}-400 text-gray-900 dark:text-white scale-105` 
                    : 'text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isActive ? `bg-${data.color}-500 text-white` : 'bg-gray-200 dark:bg-gray-700'}`}>
                  {key === 'sde' && <Briefcase size={14} />}
                  {key === 'core' && <Target size={14} />}
                  {key === 'data' && <Sparkles size={14} />}
                </div>
                {data.title}
              </button>
            );
          })}
        </div>

        {/* Roadmap Timeline */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar bg-white dark:bg-tn-dark-card">
          <div className="relative border-l-2 border-dashed border-gray-200 dark:border-gray-700 ml-4 space-y-12">
            
            {roleData.years.map((yearStep, index) => (
              <div key={index} className="relative pl-10 group">
                {/* Numbered Indicator */}
                <div className={`absolute -left-[21px] top-0 w-10 h-10 rounded-2xl flex items-center justify-center font-bold shadow-lg transition-transform group-hover:scale-110 ${colors[roleData.color]} text-white border-4 border-white dark:border-tn-dark-card`}>
                  {index + 1}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {yearStep.year}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {yearStep.tasks.map((task, tidx) => (
                      <div 
                        key={tidx}
                        className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 transition-all hover:shadow-md"
                      >
                        <div className={`mt-1 shrink-0 ${textColors[roleData.color]} p-1 rounded-md`}>
                          <ChevronRight size={14} />
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {task}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {index < roleData.years.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-[-48px] w-0.5 border-l-2 border-dashed border-gray-200 dark:border-gray-700"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 font-medium">
            <Lightbulb size={16} className="text-yellow-500" />
            <p>Consistency is key. Start small, build daily, and focus on fundamental clarity.</p>
          </div>
        </div>

      </div>
    </div>
  );

};

export default PlacementRoadmap;
