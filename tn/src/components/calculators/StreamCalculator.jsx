import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Share2, Calculator } from 'lucide-react';
import { calculateCutoff } from '../../utils/calculatorLogic';
import { getCourseRecommendations, getCollegeRecommendations } from '../../utils/recommenderLogic';
import { colleges as engineeringColleges } from '../../data/colleges';
import { artsColleges } from '../../data/artsColleges';
import { nursingColleges } from '../../data/nursingColleges';
import AdmissionChecklist from '../AdmissionChecklist';
import ScholarshipChecker from '../ScholarshipChecker';
import { Award, ClipboardList, Sparkles, CheckCircle2, Building2, HandCoins } from 'lucide-react';

const InputField = ({ label, value, onChange, max = 100 }) => (
  <div className="mb-4">
    <label className="label-text">{label}</label>
    <input
      type="number"
      value={value}
      onChange={(e) => {
        let val = parseInt(e.target.value);
        if (isNaN(val)) val = '';
        if (val < 0) val = 0;
        if (val > max) val = max;
        onChange(val);
      }}
      className="input-field"
      placeholder={`Max: ${max}`}
    />
  </div>
);

const StreamCalculator = ({ config, onBack, onFindColleges }) => {
  const { board, stream } = config;
  const [marks, setMarks] = useState({});
  const [result, setResult] = useState(null);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showScholarshops, setShowScholarships] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [collegeRecs, setCollegeRecs] = useState([]);

  // Load from local storage on mount if same config
  useEffect(() => {
    const saved = localStorage.getItem('cutoff_calc_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.board === board && parsed.stream === stream) {
          setMarks(parsed.marks || {});
        }
      } catch (e) {
        console.error("Could not parse saved data", e);
      }
    }
  }, [board, stream]);

  // Auto calculate when marks change
  useEffect(() => {
    const res = calculateCutoff(board, stream, marks);
    setResult(res);
    
    if (res && res.score) {
      const recs = getCourseRecommendations(stream, parseFloat(res.score), res.total);
      setRecommendations(recs);
      
      let collegesToPass = [];
      if (stream === 'Engineering') collegesToPass = engineeringColleges;
      else if (stream === 'Arts & Science' || stream === 'Commerce') collegesToPass = artsColleges;
      else if (stream === 'Nursing') collegesToPass = nursingColleges;

      const colRecs = getCollegeRecommendations(stream, parseFloat(res.score), collegesToPass, res.total);
      setCollegeRecs(colRecs);
    } else {
      setRecommendations([]);
      setCollegeRecs([]);
    }
  }, [marks, board, stream]);

  const handleMarkChange = (subject, value) => {
    setMarks((prev) => ({ ...prev, [subject]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('cutoff_calc_data', JSON.stringify({ board, stream, marks }));
    alert('Results saved successfully!');
  };

  const handleShare = async () => {
    if (navigator.share && result) {
      try {
        await navigator.share({
          title: 'My Cutoff Score',
          text: `I scored ${result.score} in ${stream} (${board})! ${result.message}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing', error);
      }
    } else {
      alert('Sharing not supported on this browser.');
    }
  };

  const renderInputs = () => {
    switch (stream) {
      case 'Engineering':
        return (
          <>
            <InputField label="Mathematics" value={marks.maths || ''} onChange={(v) => handleMarkChange('maths', v)} />
            <InputField label="Physics" value={marks.physics || ''} onChange={(v) => handleMarkChange('physics', v)} />
            <InputField label="Chemistry" value={marks.chemistry || ''} onChange={(v) => handleMarkChange('chemistry', v)} />
          </>
        );
      case 'Medical':
        return (
          <InputField label="NEET Score" value={marks.neet || ''} onChange={(v) => handleMarkChange('neet', v)} max={720} />
        );
      case 'Nursing':
        return (
          <>
            <InputField label="Biology" value={marks.biology || ''} onChange={(v) => handleMarkChange('biology', v)} />
            <InputField label="Physics" value={marks.physics || ''} onChange={(v) => handleMarkChange('physics', v)} />
            <InputField label="Chemistry" value={marks.chemistry || ''} onChange={(v) => handleMarkChange('chemistry', v)} />
          </>
        );
      case 'Arts & Science':
        return (
          <>
            <InputField label="Total Marks Possible" value={marks.totalMarks || ''} onChange={(v) => handleMarkChange('totalMarks', v)} max={1200} />
            <InputField label="Marks Obtained" value={marks.obtainedMarks || ''} onChange={(v) => handleMarkChange('obtainedMarks', v)} max={marks.totalMarks || 1200} />
          </>
        );
      case 'Commerce':
        return (
          <>
            <InputField label="Accountancy" value={marks.accountancy || ''} onChange={(v) => handleMarkChange('accountancy', v)} />
            <InputField label="Economics" value={marks.economics || ''} onChange={(v) => handleMarkChange('economics', v)} />
            <InputField label="Business Studies" value={marks.business || ''} onChange={(v) => handleMarkChange('business', v)} />
          </>
        );
      default:
        return <p>Select a valid stream.</p>;
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center p-4 animate-slide-up w-full max-w-4xl mx-auto">
      <div className="w-full mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-tn-primary hover:text-tn-secondary font-medium transition-colors">
          <ArrowLeft size={20} /> Back to Selection
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 w-full">
        {/* Left Col: Inputs */}
        <div className="card flex-1 p-6 lg:p-8">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
            <Calculator className="text-tn-primary" size={24} />
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{stream} Calculator</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{board}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {renderInputs()}
          </div>
        </div>

        {/* Right Col: Results */}
        <div className="card flex-1 p-6 lg:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-white to-gray-50 dark:from-tn-dark-card dark:to-gray-900">
          <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">Live Result</h3>
          
          {result && result.score !== null && !isNaN(result.score) ? (
            <div className="animate-fade-in w-full">
              <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-tn-primary to-purple-600 mb-4 drop-shadow-sm">
                {result.score}
                <span className="text-2xl text-gray-400 dark:text-gray-500 ml-1">/ {result.total}</span>
              </div>
              
              <div className="inline-block px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-medium mb-8">
                {result.message}
              </div>

              <div className="flex gap-4 justify-center w-full mt-auto mb-6">
                <button 
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium transition-colors"
                >
                  <Save size={18} /> Save
                </button>
                <button 
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-tn-primary hover:bg-tn-secondary text-white font-medium transition-colors shadow-md"
                >
                  <Share2 size={18} /> Share
                </button>
              </div>

              {/* Course Recommendations */}
              {recommendations.length > 0 && (
                <div className="mt-2 w-full text-left animate-fade-in">
                  <div className="flex items-center gap-2 mb-3 px-2">
                    <Sparkles size={16} className="text-purple-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">AI Recommended Courses</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {recommendations.map((rec, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-purple-50/50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800/50">
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{rec.name}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          rec.match === 'High' 
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                            : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                        }`}>
                          {rec.match} Match
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* College Recommendations */}
              {collegeRecs.length > 0 && (
                <div className="mt-8 w-full text-left animate-fade-in">
                  <div className="flex items-center gap-2 mb-3 px-2">
                    <Building2 size={16} className="text-tn-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Best Match Colleges</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {collegeRecs.slice(0, 5).map((col, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm">
                        <div className="bg-tn-primary/10 text-tn-primary text-[10px] font-bold px-2 py-1 rounded min-w-[3.5rem] text-center">
                           Code {col.code}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 line-clamp-1">{col.name}</p>
                          <span className="text-[9px] text-tn-primary font-bold uppercase">{col.tier}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 px-2 italic text-center">
                    Based on historical TNEA cutoff trends.
                  </p>
                </div>
              )}

              <div className="w-full h-px bg-gray-100 dark:bg-gray-800 my-6"></div>

              {(stream === 'Engineering' || stream === 'Arts & Science' || stream === 'Nursing') && (
                <button 
                  onClick={() => {
                    let cat = 'engineering';
                    if (stream === 'Arts & Science') cat = 'arts';
                    if (stream === 'Nursing') cat = 'nursing';
                    onFindColleges(cat);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-tn-primary hover:bg-tn-secondary text-white font-bold transition-all shadow-lg hover:shadow-tn-primary/20 mb-3"
                >
                   Find Colleges in Your District ✨
                </button>
              )}

              <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
                <button 
                  onClick={() => setShowScholarships(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-green-300 dark:border-green-800 hover:border-green-500 dark:hover:border-green-500 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 font-bold transition-all bg-green-50/30 dark:bg-green-900/10"
                >
                  <HandCoins size={18} /> Check Scholarships
                </button>
                <button 
                  onClick={() => setShowChecklist(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 font-bold transition-all"
                >
                  <ClipboardList size={18} /> Admission Checklist
                </button>
              </div>
            </div>
          ) : (
            <div className="text-gray-400 dark:text-gray-600 flex flex-col items-center gap-4 py-12">
              <Calculator size={48} className="opacity-20" />
              <p>Enter your marks to see the magic happen!</p>
            </div>
          )}
        </div>
      </div>

      {showChecklist && <AdmissionChecklist onClose={() => setShowChecklist(false)} />}
      {showScholarshops && <ScholarshipChecker onClose={() => setShowScholarships(false)} />}
    </div>
  );
};

export default StreamCalculator;
