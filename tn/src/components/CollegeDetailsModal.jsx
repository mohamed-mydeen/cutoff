import React from 'react';
import { X, ExternalLink, Building2, MapPin, Hash, BookOpen, Clock, BarChart3, Globe } from 'lucide-react';
import { getCollegeDetails, getCollegeWebsite, getCollegeTier } from '../utils/collegeDataService';

const CollegeDetailsModal = ({ college, stream, onClose }) => {
  if (!college) return null;

  const details = getCollegeDetails(college.code, stream);
  const website = getCollegeWebsite(college.name, college.code);
  const tier = getCollegeTier(college.code);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in shadow-2xl">
      <div className="bg-white dark:bg-tn-dark-card w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[95vh] overflow-hidden transform animate-slide-up border border-gray-100 dark:border-gray-800">
        
        {/* Banner Section */}
        <div className="relative h-32 bg-gradient-to-r from-tn-primary to-purple-600 p-6 overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
            <Building2 size={120} />
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 text-white rounded-full transition-all group z-10"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform" />
          </button>
          
          <div className="mt-4">
            <span className="bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md border border-white/30">
              {tier} Institution
            </span>
          </div>
        </div>

        {/* Header Info */}
        <div className="px-8 -mt-8 relative z-0">
          <div className="bg-white dark:bg-tn-dark-card rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                  {college.name}
                </h2>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700">
                    <Hash size={14} className="text-tn-primary" />
                    <span className="font-mono font-bold">{college.code}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-red-500" />
                    <span className="font-medium">{college.district || 'Tamil Nadu'}</span>
                  </div>
                </div>
              </div>
              
              <a 
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-tn-primary hover:bg-tn-secondary text-white rounded-xl font-bold transition-all shadow-lg shadow-tn-primary/20 hover:-translate-y-1"
              >
                <Globe size={18} /> Visit Website <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Content Tabs/Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Department List */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-gray-800 pb-3">
                <BookOpen size={20} className="text-tn-primary" />
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Available Courses & Branches</h3>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900/40 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-800">
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Department / Course Name</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center w-32">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {details.map((dept, i) => (
                      <tr key={i} className="hover:bg-white dark:hover:bg-gray-800 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm text-[10px] font-bold text-tn-primary border border-gray-100 dark:border-gray-600">
                              {dept.code}
                            </div>
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-tn-primary">
                              {dept.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-[10px] font-bold border border-blue-100 dark:border-blue-800/50">
                            Available
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Insights */}
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-800/50">
                <div className="flex items-center gap-2 mb-3 text-blue-700 dark:text-blue-300">
                  <BookOpen size={18} />
                  <h4 className="font-bold">Academic Focus</h4>
                </div>
                <p className="text-xs text-blue-600/80 dark:text-blue-400/80 leading-relaxed">
                  This institution offers a wide range of {stream !== 'Engineering' ? 'Arts & Science' : 'Engineering'} degree programs. Please contact the college directly for current seat availability and intake details.
                </p>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/10 p-5 rounded-2xl border border-orange-100 dark:border-orange-800/50">
                <div className="flex items-center gap-2 mb-3 text-orange-700 dark:text-orange-300">
                  <Clock size={18} />
                  <h4 className="font-bold">Next Steps</h4>
                </div>
                <ul className="text-xs space-y-2 text-orange-600/80 dark:text-orange-400/80">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 shrink-0"></span>
                    Visit official site for Fee structure.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1 shrink-0"></span>
                    Add to Shortlist for Choice Filling.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Area */}
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 flex justify-center italic text-[10px] text-gray-400">
          Data generated based on TNEA / TNGASA historical trends. Actual results may vary.
        </div>

      </div>
    </div>
  );
};

export default CollegeDetailsModal;
