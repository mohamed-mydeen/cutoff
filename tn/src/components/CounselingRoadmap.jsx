import React from 'react';
import { X, CheckCircle2, ChevronRight, CheckSquare, ListOrdered, FileEdit, Award, GraduationCap } from 'lucide-react';

const CounselingRoadmap = ({ onClose }) => {
  const steps = [
    {
      title: "1. Online Registration",
      desc: "Register on TNEA/Counseling portal, pay the initial fee, and fill personal details.",
      icon: <CheckSquare size={24} />,
      status: "completed"
    },
    {
      title: "2. Certificate Upload & Verification",
      desc: "Upload scanned copies of 10th, 12th, TC, Community, and Nativity certificates. Verified at TFC centers if needed.",
      icon: <FileEdit size={24} />,
      status: "current"
    },
    {
      title: "3. Rank Publication",
      desc: "Based on normalization and cutoff marks, a category-wise rank list is published.",
      icon: <ListOrdered size={24} />,
      status: "upcoming"
    },
    {
      title: "4. Choice Filling",
      desc: "Add your preferred colleges and branches as choices. Crucial step - use your Shortlist!",
      icon: <CheckCircle2 size={24} />,
      status: "upcoming",
      highlight: true
    },
    {
      title: "5. Tentative & Final Allotment",
      desc: "System attempts to allocate your highest possible choice based on your rank. You can accept, upward move, or decline.",
      icon: <Award size={24} />,
      status: "upcoming"
    },
    {
      title: "6. Join College",
      desc: "Download the provisional allotment order and report to the college before the deadline.",
      icon: <GraduationCap size={24} />,
      status: "upcoming"
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-tn-dark-card w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-800 animate-slide-up">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-800 bg-tn-primary/5">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
               Counseling Roadmap 🗺️
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Step-by-step generic timeline for Tamil Nadu Counseling (TNEA/Medical)
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Roadmap Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          <div className="relative pl-4 sm:pl-8 border-l-2 border-gray-200 dark:border-gray-700 space-y-8 pb-4">
            
            {steps.map((step, index) => {
              const isCompleted = step.status === 'completed';
              const isCurrent = step.status === 'current';
              const isUpcoming = step.status === 'upcoming';
              
              return (
                <div key={index} className="relative flex items-start gap-4 sm:gap-6 group">
                  {/* Timeline Badge */}
                  <div className={`absolute -left-[30px] sm:-left-[46px] w-8 h-8 rounded-full flex items-center justify-center border-4 border-white dark:border-tn-dark-card transition-all ${
                    isCompleted ? 'bg-green-500 text-white' :
                    isCurrent ? 'bg-tn-primary text-white shadow-lg shadow-tn-primary/30 ring-4 ring-tn-primary/20' :
                    'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                  }`}>
                    {isCompleted ? <CheckCircle2 size={16} /> : <span className="font-bold text-xs">{index + 1}</span>}
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 p-5 rounded-xl border transition-all ${
                    isCurrent ? 'bg-tn-primary/5 border-tn-primary/30 shadow-md transform -translate-y-1' :
                    step.highlight ? 'bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800/50' :
                    'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg ${
                        isCurrent ? 'bg-tn-primary text-white' :
                        step.highlight ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400' :
                        'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}>
                        {step.icon}
                      </div>
                      <h3 className={`font-semibold text-lg ${
                        isCurrent ? 'text-tn-primary' : 
                        step.highlight ? 'text-purple-700 dark:text-purple-300' :
                        'text-gray-900 dark:text-gray-100'
                      }`}>
                        {step.title}
                      </h3>
                      
                      {isCurrent && (
                        <span className="ml-auto text-[10px] font-bold uppercase tracking-wider bg-tn-primary text-white px-2 py-1 rounded-md animate-pulse">
                          Current Phase
                        </span>
                      )}
                    </div>
                    
                    <p className={`text-sm ${
                      isCurrent || step.highlight ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CounselingRoadmap;
