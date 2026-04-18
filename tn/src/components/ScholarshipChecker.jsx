import React, { useState } from 'react';
import { X, HandCoins, CheckCircle2, AlertCircle, RefreshCw, Briefcase, GraduationCap, Building2 } from 'lucide-react';

const ScholarshipChecker = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    firstGrad: null,
    govtSchool: null,
    income: null,
    community: null
  });

  const handleAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const getResults = () => {
    const scholarships = [];
    
    // First Grad
    if (answers.firstGrad === 'yes') {
      scholarships.push({
        title: "First Generation Graduate Scholarship",
        desc: "Tuition fee waiver (usually around ₹20,000 for government quota in self-financing colleges, or fully free in Govt colleges).",
        icon: <GraduationCap size={24} className="text-blue-500" />
      });
    }

    // 7.5% Govt Quota
    if (answers.govtSchool === 'yes') {
      scholarships.push({
        title: "7.5% Govt School Quota",
        desc: "Horizontal reservation. Fully free education (tuition, hostel, mess) if allotted under this specific quota in TNEA/Medical.",
        icon: <Building2 size={24} className="text-green-500" />
      });
    }

    // Post Matric SC/SCA/ST
    if (answers.income === 'yes' && ['sc', 'sca', 'st', 'scc'].includes(answers.community)) {
      scholarships.push({
        title: "Post Matric Scholarship (SC/SCA/ST/SCC)",
        desc: "Requires annual income < ₹2.5L. Substantial fee concession / direct bank transfer of scholarship amount.",
        icon: <Briefcase size={24} className="text-purple-500" />
      });
    }

    // BC/MBC/DNC Scholarship
    if (answers.income === 'yes' && ['bc', 'bcm', 'mbc', 'dnc'].includes(answers.community)) {
      scholarships.push({
        title: "BC/MBC/DNC Scholarship",
        desc: "Requires annual income < ₹2L/₹2.5L. Fee exemption or scholarship reimbursement if admitted under Govt Quota.",
        icon: <HandCoins size={24} className="text-yellow-500" />
      });
    }

    return scholarships;
  };

  const results = getResults();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-tn-dark-card w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up border border-gray-200 dark:border-gray-800">
        
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-800 bg-purple-50 dark:bg-purple-900/10">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-2 rounded-lg">
              <HandCoins size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Scholarship Checker</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Discover your fee concessions</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  1. Are you the first person in your family to become a graduate?
                </label>
                <div className="flex gap-4">
                  <button onClick={() => handleAnswer('firstGrad', 'yes')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.firstGrad === 'yes' ? 'border-tn-primary bg-tn-primary/10 text-tn-primary font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>Yes</button>
                  <button onClick={() => handleAnswer('firstGrad', 'no')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.firstGrad === 'no' ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-600 font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>No</button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  2. Did you study continuously from 6th to 12th standard in a Tamil Nadu Government School?
                </label>
                <div className="flex gap-4">
                  <button onClick={() => handleAnswer('govtSchool', 'yes')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.govtSchool === 'yes' ? 'border-tn-primary bg-tn-primary/10 text-tn-primary font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>Yes</button>
                  <button onClick={() => handleAnswer('govtSchool', 'no')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.govtSchool === 'no' ? 'border-gray-400 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>No</button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  3. Select your community
                </label>
                <select 
                  className="w-full input-field"
                  value={answers.community || ''}
                  onChange={(e) => handleAnswer('community', e.target.value)}
                >
                  <option value="" disabled>Select Community...</option>
                  <option value="oc">OC</option>
                  <option value="bc">BC</option>
                  <option value="bcm">BCM</option>
                  <option value="mbc">MBC/DNC</option>
                  <option value="sc">SC</option>
                  <option value="sca">SCA</option>
                  <option value="st">ST</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  4. Is your parents' annual income less than ₹2.5 Lakhs?
                </label>
                <div className="flex gap-4">
                  <button onClick={() => handleAnswer('income', 'yes')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.income === 'yes' ? 'border-green-500 bg-green-50 dark:bg-green-900/10 text-green-600 font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>Yes (&lt;2.5L)</button>
                  <button onClick={() => handleAnswer('income', 'no')} className={`flex-1 py-2 px-4 rounded-xl border-2 transition-all ${answers.income === 'no' ? 'border-gray-400 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>No</button>
                </div>
              </div>

              <button 
                disabled={!answers.firstGrad || !answers.govtSchool || !answers.community || !answers.income}
                onClick={() => setStep(2)}
                className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                Analyze Eligibility
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in custom-scrollbar max-h-[50vh] overflow-y-auto">
              {results.length > 0 ? (
                <>
                  <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-4 rounded-xl flex items-center justify-center gap-2 border border-green-200 dark:border-green-800/50 mb-6 font-semibold">
                    <CheckCircle2 size={20} /> You are eligible for {results.length} benefits!
                  </div>
                  
                  {results.map((res, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 border border-gray-100 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                      <div className="p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                        {res.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">{res.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-snug">{res.desc}</p>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-center text-gray-400 mt-4 px-4 italic">
                    Disclaimer: This is an estimation. Final eligibility is determined during certificate verification using original valid documents.
                  </p>
                </>
              ) : (
                <div className="text-center py-8 text-gray-500 flex flex-col items-center">
                  <AlertCircle size={48} className="mb-4 opacity-50" />
                  <p className="mb-2">Unfortunately, based on the details provided, you might not be eligible for the major special fee concessions.</p>
                  <p className="text-sm text-gray-400">However, you can still apply for general merit and check with individual colleges for private scholarships!</p>
                </div>
              )}

              <button 
                onClick={() => {
                  setStep(1);
                  setAnswers({ firstGrad: null, govtSchool: null, income: null, community: null });
                }}
                className="w-full flex items-center justify-center gap-2 py-3 mt-6 text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                <RefreshCw size={18} /> Check Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScholarshipChecker;
