import React, { useState } from 'react';
import { X, CheckSquare, FileText, AlertCircle, Info, Award, Calendar } from 'lucide-react';

const AdmissionChecklist = ({ onClose }) => {
  const documents = [
    { id: 1, title: '10th Marksheet', desc: 'Original and 3 photocopies', mandatory: true },
    { id: 2, title: '11th & 12th Marksheets', desc: 'Original and 3 photocopies', mandatory: true },
    { id: 3, title: 'Transfer Certificate (TC)', desc: 'From the last studied institution', mandatory: true },
    { id: 4, title: 'Community Certificate', desc: 'Crucial for communal reservation (TNEA Quota)', mandatory: true },
    { id: 5, title: 'Nativity Certificate', desc: 'Only if you studied 8th-12th outside TN but are a native', mandatory: false },
    { id: 6, title: 'First Graduate Certificate', desc: 'Required for tuition fee concession if you are the 1st graduate', mandatory: false },
    { id: 7, title: 'Income Certificate', desc: 'Required for Post Matric Scholarship (BC/MBC/SC/ST)', mandatory: false },
    { id: 8, title: 'Aadhar Card', desc: 'For identity verification', mandatory: true },
    { id: 9, title: 'Passport Size Photos', desc: 'Typically 5-8 copies needed during admission', mandatory: true }
  ];

  const [checkedItems, setCheckedItems] = useState([]);

  const toggleCheck = (id) => {
    if (checkedItems.includes(id)) {
      setCheckedItems(checkedItems.filter(item => item !== id));
    } else {
      setCheckedItems([...checkedItems, id]);
    }
  };

  const progress = Math.round((checkedItems.length / documents.length) * 100);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-tn-dark-card w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden transform animate-slide-up border border-gray-200 dark:border-gray-800">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-2 rounded-lg">
              <CheckSquare size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admission Checklist</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Essential documents for TN Counseling</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4 pb-2 bg-white dark:bg-tn-dark-card">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-gray-700 dark:text-gray-300">Preparation Progress</span>
            <span className="text-tn-primary">{progress}% Ready</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-tn-primary h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* List Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
          <div className="mb-4 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-4 rounded-xl flex items-start gap-3 border border-blue-100 dark:border-blue-800">
            <Info size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">
              Ensure you have all original certificates ready before TNEA / Medical counseling starts. Keep at least 3 attested photocopies of each document in a secure folder.
            </p>
          </div>

          {documents.map((doc) => (
            <div 
              key={doc.id}
              onClick={() => toggleCheck(doc.id)}
              className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                checkedItems.includes(doc.id) 
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/10 dark:border-green-500/50' 
                  : 'border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-transparent'
              }`}
            >
              <div className={`mt-0.5 shrink-0 w-6 h-6 rounded flex items-center justify-center border-2 transition-colors ${
                checkedItems.includes(doc.id)
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 dark:border-gray-600'
              }`}>
                {checkedItems.includes(doc.id) && <CheckSquare size={16} strokeWidth={3} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className={`font-semibold ${checkedItems.includes(doc.id) ? 'text-gray-900 dark:text-gray-100 line-through opacity-70' : 'text-gray-900 dark:text-gray-100'}`}>
                    {doc.title}
                  </h4>
                  {doc.mandatory ? (
                    <span className="text-[10px] uppercase font-bold text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded-full">Mandatory</span>
                  ) : (
                    <span className="text-[10px] uppercase font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">Optional</span>
                  )}
                </div>
                <p className={`text-sm ${checkedItems.includes(doc.id) ? 'text-gray-500 opacity-70' : 'text-gray-500 dark:text-gray-400'}`}>
                  {doc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AdmissionChecklist;
