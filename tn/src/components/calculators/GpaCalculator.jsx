import React, { useState } from 'react';
import { Plus, Trash2, ArrowLeft, RotateCcw, Award } from 'lucide-react';

const GRADES = [
  { label: 'O (Outstanding)', value: 10 },
  { label: 'A+ (Excellent)', value: 9 },
  { label: 'A (Very Good)', value: 8 },
  { label: 'B+ (Good)', value: 7 },
  { label: 'B (Average)', value: 6 },
  { label: 'C (Satisfactory)', value: 5 },
  { label: 'RA (Re-Appearance)', value: 0 }
];

const GpaCalculator = ({ onBack }) => {
  const [courses, setCourses] = useState([
    { id: 1, name: '', credits: 3, grade: 10 },
    { id: 2, name: '', credits: 4, grade: 10 },
    { id: 3, name: '', credits: 3, grade: 10 }
  ]);

  const addCourse = () => {
    setCourses([...courses, { id: Date.now(), name: '', credits: 3, grade: 10 }]);
  };

  const removeCourse = (id) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const updateCourse = (id, field, value) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const calculateGPA = () => {
    let totalCredits = 0;
    let weightedPoints = 0;
    
    courses.forEach(c => {
      const credits = parseFloat(c.credits) || 0;
      totalCredits += credits;
      weightedPoints += (credits * c.grade);
    });

    return totalCredits > 0 ? (weightedPoints / totalCredits).toFixed(2) : '0.00';
  };

  const result = calculateGPA();

  return (
    <div className="animate-fade-in max-w-4xl mx-auto w-full">
      <div className="card p-6 md:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Semester GPA Calculator</h2>
            <p className="text-sm text-gray-500 mt-1">Based on Anna University Regulation 2021</p>
          </div>
          <div className="text-right">
            <span className="text-sm text-gray-400 block mb-1 uppercase font-bold tracking-widest">GPA</span>
            <span className="text-4xl font-black text-tn-primary">{result}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="hidden md:grid grid-cols-12 gap-4 px-2 text-xs font-bold text-gray-400 uppercase mb-2">
            <div className="col-span-6">Course Name (Optional)</div>
            <div className="col-span-2 text-center">Credits</div>
            <div className="col-span-3">Grade</div>
            <div className="col-span-1"></div>
          </div>

          {courses.map((course, index) => (
            <div key={course.id} className="bg-gray-50 dark:bg-gray-900/40 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4 md:space-y-0 md:bg-transparent md:border-none md:p-0 md:grid md:grid-cols-12 md:gap-4 md:items-center">
              <div className="md:col-span-6">
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 md:hidden">Course Name</label>
                <input 
                  type="text"
                  placeholder={`Course ${index + 1}`}
                  value={course.name}
                  onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                  className="input-field py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 md:contents">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 md:hidden">Credits</label>
                  <input 
                    type="number"
                    min="1"
                    max="10"
                    value={course.credits}
                    onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                    className="input-field py-2.5 text-sm md:text-center"
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 md:hidden">Grade</label>
                  <select 
                    value={course.grade}
                    onChange={(e) => updateCourse(course.id, 'grade', parseInt(e.target.value))}
                    className="input-field py-2.5 text-sm"
                  >
                    {GRADES.map(g => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="md:col-span-1 flex justify-end">
                <button 
                  onClick={() => removeCourse(course.id)}
                  className="w-full md:w-auto mt-2 md:mt-0 py-2 md:py-0 border md:border-none border-red-100 dark:border-red-900/30 rounded-lg flex items-center justify-center gap-2 md:block text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                  <span className="md:hidden text-xs font-bold uppercase">Remove Subject</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={addCourse}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 transition-all font-bold text-sm"
          >
            <Plus size={18} /> Add Subject
          </button>
          <button 
             onClick={() => setCourses([{ id: 1, name: '', credits: 3, grade: 10 }])}
             className="flex items-center justify-center gap-2 py-3 px-6 text-gray-400 hover:text-gray-600 font-bold text-sm"
          >
            <RotateCcw size={18} /> Reset
          </button>
        </div>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800/50 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg border-2 border-tn-primary">
            <Award size={32} className="text-tn-primary" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h4 className="font-bold text-gray-900 dark:text-white text-lg">Academic Standing</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-1">
              Your GPA is {result}. {parseFloat(result) >= 9.0 ? 'You are performing exceptionally well! Maintain this to graduate with First Class with Distinction.' : parseFloat(result) >= 8.0 ? 'Great job! You have a solid academic record.' : 'Keep pushing! Focus on your core credits to improve your standing.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GpaCalculator;
