import React, { useState } from 'react';
import { BookOpen, GraduationCap, ArrowRight, Route } from 'lucide-react';
import CounselingRoadmap from './CounselingRoadmap';

const BOARDS = ['Tamil Nadu State Board', 'CBSE'];
const STREAMS = ['Engineering', 'Medical', 'Nursing', 'Arts & Science', 'Commerce'];

const Home = ({ onStart }) => {
  const [board, setBoard] = useState(BOARDS[0]);
  const [stream, setStream] = useState(STREAMS[0]);
  const [showRoadmap, setShowRoadmap] = useState(false);

  const handleStart = () => {
    onStart({ board, stream });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div className="card max-w-lg w-full p-5 sm:p-8">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-tn-primary/10 rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="text-tn-primary w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Calculate Your Future
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Select your board and stream to get started
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="label-text flex items-center gap-2">
              <BookOpen size={16} /> Board
            </label>
            <div className="relative">
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                className="input-field appearance-none cursor-pointer"
              >
                {BOARDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label-text flex items-center gap-2">
              <GraduationCap size={16} /> Stream
            </label>
            <div className="relative flex flex-wrap gap-3 mt-2">
              {STREAMS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStream(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    stream === s
                      ? 'bg-tn-primary text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStart}
            className="btn-primary w-full mt-8 flex items-center justify-center gap-2 group"
          >
            Start Calculation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => setShowRoadmap(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-tn-primary/30 text-tn-primary hover:bg-tn-primary/5 font-semibold transition-all mt-6"
          >
            <Route size={18} /> View Counseling Roadmap Setup
          </button>
        </div>
      </div>
      
      {showRoadmap && <CounselingRoadmap onClose={() => setShowRoadmap(false)} />}
    </div>
  );
};

export default Home;
