import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Info, BookOpen, Brain, MessageCircle, FileText, ChevronRight } from 'lucide-react';

const APTITUDE_TOPICS = [
  { id: 'quant_1', category: 'Quantitative', title: 'Percentages & Averages' },
  { id: 'quant_2', category: 'Quantitative', title: 'Profit, Loss & Discount' },
  { id: 'quant_3', category: 'Quantitative', title: 'Time, Speed & Distance' },
  { id: 'quant_4', category: 'Quantitative', title: 'Simple & Compound Interest' },
  { id: 'logic_1', category: 'Logical', title: 'Syllogism & Coding-Decoding' },
  { id: 'logic_2', category: 'Logical', title: 'Blood Relations & Directions' },
  { id: 'logic_3', category: 'Logical', title: 'Seating Arrangement' },
  { id: 'verbal_1', category: 'Verbal', title: 'Reading Comprehension' },
  { id: 'verbal_2', category: 'Verbal', title: 'Sentence Correction' },
  { id: 'verbal_3', category: 'Verbal', title: 'Critical Reasoning' }
];

const INTERVIEW_TIPS = [
  {
    q: "Tell me about yourself",
    a: "Focus on: Past (Education), Present (Current projects/skills), and Future (Career goals). Keep it under 2 minutes."
  },
  {
    q: "What are your strengths and weaknesses?",
    a: "Share a strength that fits the role. For weaknesses, pick a real skill gap and explain how you are currently improving it."
  },
  {
    q: "What is the STAR Method?",
    a: "Situation, Task, Action, Result. Use this to structure your answers for behavioral questions (e.g., 'Tell me about a time you solved a conflict')."
  }
];

const PlacementPrep = () => {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('tn_placement_prep');
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  const toggleTopic = (id) => {
    const next = completed.includes(id) 
      ? completed.filter(i => i !== id) 
      : [...completed, id];
    setCompleted(next);
    localStorage.setItem('tn_placement_prep', JSON.stringify(next));
  };

  const progress = Math.round((completed.length / APTITUDE_TOPICS.length) * 100);

  return (
    <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      
      {/* Aptitude Tracker */}
      <div className="lg:col-span-2 space-y-6">
        <div className="card p-6 border-l-4 border-l-orange-500">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg">
                <Brain size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Aptitude Master List</h3>
                <p className="text-sm text-gray-500">Track your preparation progress</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-orange-500">{progress}%</span>
            </div>
          </div>

          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 mb-8">
            <div className="bg-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {APTITUDE_TOPICS.map(topic => (
              <button
                key={topic.id}
                onClick={() => toggleTopic(topic.id)}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                  completed.includes(topic.id)
                    ? 'bg-orange-50 dark:bg-orange-900/10 border-orange-500/50'
                    : 'bg-white dark:bg-transparent border-gray-100 dark:border-gray-800 hover:border-orange-200'
                }`}
              >
                {completed.includes(topic.id) 
                  ? <CheckSquare className="text-orange-500" size={20} fill="currentColor" /> 
                  : <Square className="text-gray-300" size={20} />
                }
                <div>
                  <span className="text-[10px] uppercase font-bold text-orange-500/60 block">{topic.category}</span>
                  <span className={`text-sm font-semibold ${completed.includes(topic.id) ? 'text-gray-500 line-through' : 'text-gray-900 dark:text-gray-100'}`}>
                    {topic.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interview Prep */}
      <div className="space-y-6">
        <div className="card p-6 bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
              <MessageCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Interview Guide</h3>
          </div>

          <div className="space-y-6">
            {INTERVIEW_TIPS.map((tip, i) => (
              <div key={i} className="space-y-2">
                <h4 className="text-sm font-bold text-blue-700 dark:text-blue-400 flex items-center gap-2">
                  <BookOpen size={14} /> {tip.q}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed pl-6 italic border-l-2 border-blue-200 dark:border-blue-800">
                  {tip.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-white dark:bg-gray-800 rounded-xl border border-blue-100 dark:border-blue-800/50">
            <div className="flex items-start gap-3">
              <Info className="text-blue-500 shrink-0" size={16} />
              <p className="text-[10px] text-gray-500 leading-relaxed italic">
                Remember: Mock interviews decrease 70% of anxiety. Record yourself speaking on camera to spot body language issues.
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
           <div className="flex items-center gap-3 mb-4">
              <FileText className="text-green-500" size={20} />
              <h3 className="font-bold text-gray-900 dark:text-white">Resume Tip</h3>
           </div>
           <p className="text-[11px] text-gray-500 leading-normal">
              Keep your resume to 1 page. Ensure clear sections for Projects, Certifications, and Skills. Use keywords from the job description to pass Applicant Tracking Systems (ATS).
           </p>
        </div>
      </div>

    </div>
  );
};

export default PlacementPrep;
