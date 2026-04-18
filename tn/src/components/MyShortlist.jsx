import React, { useState, useEffect } from 'react';
import { BookmarkMinus, Hash, MapPin, Building, Info } from 'lucide-react';
import { colleges as engineeringColleges } from '../data/colleges';
import { artsColleges } from '../data/artsColleges';
import { nursingColleges } from '../data/nursingColleges';
import { parseDistrict } from '../utils/districtParser';
import CollegeDetailsModal from './CollegeDetailsModal';

const MyShortlist = () => {
  const [shortlisted, setShortlisted] = useState([]);
  const [savedColleges, setSavedColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tn_shortlisted_colleges');
      if (saved) {
        const parsed = JSON.parse(saved);
        setShortlisted(parsed);
      }
    } catch {
      setShortlisted([]);
    }
  }, []);

  useEffect(() => {
    // Merge all lists to find matching college details
    const allColleges = [...engineeringColleges, ...artsColleges, ...nursingColleges];
    
    const matched = shortlisted.map(code => {
      const found = allColleges.find(c => c.code === code);
      if (found) {
        return {
          ...found,
          district: found.name ? parseDistrict(found.name) : 'Unknown District'
        };
      }
      return null;
    }).filter(Boolean);

    setSavedColleges(matched);
  }, [shortlisted]);

  const handleRemove = (codeToRemove) => {
    const updated = shortlisted.filter(code => code !== codeToRemove);
    setShortlisted(updated);
    localStorage.setItem('tn_shortlisted_colleges', JSON.stringify(updated));
  };

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 animate-fade-in flex flex-col h-full">
      <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          My Shortlist 🔖
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Prepare for your counseling choice-filling by reviewing your saved colleges below.
        </p>
      </div>

      <div className="mb-6 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 p-4 rounded-xl flex items-start gap-3 border border-purple-100 dark:border-purple-800/50">
        <Info size={20} className="shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed">
          <strong>Tip for TNEA Choice Filling:</strong> Arrange your choices carefully from your most preferred to least preferred college. Keep this list handy during your official online choice filling session!
        </p>
      </div>

      {savedColleges.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-16 bg-white dark:bg-tn-dark-card rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <Building size={48} className="opacity-20 mb-4" />
          <p className="text-lg font-medium text-gray-500">Your shortlist is empty</p>
          <p className="text-sm mt-2">Go back to the Colleges tab and click the bookmark icon to save colleges here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
          {savedColleges.map((college, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedCollege(college)}
              className="card p-5 relative border-l-4 border-l-tn-primary flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg p-3 shrink-0 flex flex-col items-center justify-center font-bold font-mono min-w-[4rem]">
                <Hash size={14} className="mb-1 opacity-50" />
                {college.code}
              </div>
              <div className="flex-1 pr-10">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 leading-tight mb-2">
                  {college.name}
                </h3>
                {college.district && college.district !== 'Unknown District' && (
                  <div className="flex items-center gap-1 text-xs text-tn-primary bg-tn-primary/5 w-fit px-2 py-1 rounded-md">
                    <MapPin size={12} /> {college.district}
                  </div>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(college.code);
                }}
                className="absolute top-4 right-4 sm:relative sm:top-0 sm:right-0 p-2 rounded-full text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 transition-colors"
                title="Remove from shortlist"
              >
                <BookmarkMinus size={20} />
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedCollege && (
        <CollegeDetailsModal 
          college={selectedCollege} 
          stream="Engineering" // Defaulting to engineering for details if unknown
          onClose={() => setSelectedCollege(null)} 
        />
      )}
    </div>
  );
};

export default MyShortlist;
