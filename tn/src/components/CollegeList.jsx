import React, { useState, useMemo } from 'react';
import { Search, Filter, Laptop, GraduationCap, HeartPulse, MapPin, Hash, Bookmark, BookmarkCheck } from 'lucide-react';
import { colleges } from '../data/colleges';
import { artsColleges } from '../data/artsColleges';
import { nursingColleges } from '../data/nursingColleges';
import { parseDistrict, TN_DISTRICTS } from '../utils/districtParser';
import CollegeDetailsModal from './CollegeDetailsModal';

const CollegeList = ({ initialCategory = 'engineering' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [collegeType, setCollegeType] = useState(initialCategory); // 'engineering', 'arts', or 'nursing'
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedCollege, setSelectedCollege] = useState(null);

  const [shortlisted, setShortlisted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tn_shortlisted') || '[]');
    } catch (e) {
      return [];
    }
  });

  const toggleShortlist = (code) => {
    const next = shortlisted.includes(code)
      ? shortlisted.filter(c => c !== code)
      : [...shortlisted, code];
    setShortlisted(next);
    localStorage.setItem('tn_shortlisted', JSON.stringify(next));
  };

  const activeData = useMemo(() => {
    switch (collegeType) {
      case 'arts': return artsColleges;
      case 'nursing': return nursingColleges;
      default: return colleges;
    }
  }, [collegeType]);

  const filteredColleges = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return activeData
      .map((college) => ({
        ...college,
        district: parseDistrict(college.name)
      }))
      .filter((college) => {
        const matchesTerm = college.name.toLowerCase().includes(term) || college.code.toLowerCase().includes(term);
        const matchesDistrict = selectedDistrict === 'All' ? true : college.district === selectedDistrict;
        return matchesTerm && matchesDistrict;
      });
  }, [searchTerm, activeData, selectedDistrict]);

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 animate-fade-in flex flex-col h-full overflow-hidden">
      
      {/* Header Section */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            College Directory
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Search and browse through {activeData.length} {collegeType} colleges in Tamil Nadu
          </p>
        </div>
        
        {/* District Filter */}
        <div className="relative group w-full sm:w-64">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
            <Filter className="text-tn-primary group-hover:scale-110 transition-transform" size={18} />
          </div>
          <select 
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="appearance-none w-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-tn-primary/50 dark:hover:border-tn-primary/50 focus:border-tn-primary focus:ring-4 focus:ring-tn-primary/20 rounded-xl pl-11 pr-10 py-3 text-sm font-semibold text-gray-800 dark:text-gray-100 transition-all cursor-pointer shadow-sm relative z-0"
            style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
          >
            <option value="All">All Districts</option>
            {TN_DISTRICTS.map(dist => (
              <option key={dist} value={dist}>{dist}</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 group-hover:text-tn-primary transition-colors z-10">
            <svg className="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* Categories & Search */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Horizontal Scroll categories on mobile */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-1">
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit min-w-max">
                    <button
                        onClick={() => setCollegeType('engineering')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-bold ${
                        collegeType === 'engineering'
                            ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-md'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                        }`}
                    >
                        <Laptop size={16} /> Engineering
                    </button>
                    <button
                        onClick={() => setCollegeType('arts')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-bold ${
                        collegeType === 'arts'
                            ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-md'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                        }`}
                    >
                        <GraduationCap size={16} /> Arts & Science
                    </button>
                    <button
                        onClick={() => setCollegeType('nursing')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-bold ${
                        collegeType === 'nursing'
                            ? 'bg-white dark:bg-gray-700 text-tn-primary dark:text-white shadow-md'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                        }`}
                    >
                        <HeartPulse size={16} /> Nursing
                    </button>
                </div>
            </div>

            {/* Search Input */}
            <div className="relative group flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="text-gray-400 group-focus-within:text-tn-primary transition-colors" size={18} />
                </div>
                <input
                    type="text"
                    placeholder="Search by college name or code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-11 bg-white dark:bg-gray-800 border-2"
                />
            </div>
        </div>
      </div>

      {/* College Grid */}
      {filteredColleges.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gray-50 dark:bg-gray-900/50 rounded-3xl border-2 border-dashed border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <Search className="text-gray-300" size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No colleges found</h3>
          <p className="text-gray-500">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-20 overflow-y-auto no-scrollbar pr-1">
          {filteredColleges.map((college, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedCollege(college)}
              className="card relative p-5 hover:-translate-y-1 transition-transform flex items-start gap-4 cursor-pointer border-2 border-transparent hover:border-tn-primary/20"
            >
              <div className="bg-tn-primary/10 text-tn-primary rounded-lg p-3 shrink-0 flex flex-col items-center justify-center font-bold font-mono min-w-[56px] shadow-sm">
                <Hash size={16} className="mb-1 opacity-50" />
                {college.code}
              </div>
              <div className="flex-1 flex flex-col justify-between h-full">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 leading-tight mb-2 group-hover:text-tn-primary transition-colors">
                  {college.name}
                </h3>
                {college.district !== 'Unknown District' && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-tn-primary bg-tn-primary/5 w-fit px-2.5 py-1 rounded-full mt-auto">
                    <MapPin size={12} /> {college.district}
                  </div>
                )}
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleShortlist(college.code);
                  }}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-all z-10"
                  aria-label="Toggle Shortlist"
                >
                  {shortlisted.includes(college.code) ? (
                    <BookmarkCheck className="text-tn-primary" size={20} fill="currentColor" />
                  ) : (
                    <Bookmark className="text-gray-400 hover:text-tn-primary" size={20} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedCollege && (
        <CollegeDetailsModal 
          college={selectedCollege} 
          stream={collegeType} 
          onClose={() => setSelectedCollege(null)} 
        />
      )}
    </div>
  );
};

export default CollegeList;
