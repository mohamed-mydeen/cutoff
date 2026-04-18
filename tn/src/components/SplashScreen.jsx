import React from 'react';
import { GraduationCap } from 'lucide-react';

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 z-[200] bg-tn-dark flex flex-col items-center justify-between py-12 px-6 overflow-hidden">
      {/* Top Section */}
      <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
        <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
          In the name of God
        </p>
      </div>

      {/* Center Section */}
      <div className="flex flex-col items-center gap-6">
        <div className="relative group animate-bounce-slow">
            <div className="absolute -inset-4 bg-tn-primary/20 rounded-full blur-2xl group-hover:bg-tn-primary/30 transition-all duration-1000"></div>
            <div className="bg-gradient-to-br from-tn-primary to-purple-600 p-6 rounded-3xl shadow-2xl relative border border-white/10">
                <GraduationCap size={60} className="text-white" />
            </div>
        </div>
        
        <div className="text-center space-y-2">
            <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-tn-primary to-purple-400 tracking-tighter animate-slide-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                CollegeGenius
            </h1>
        </div>

        {/* Loading Indicator */}
        <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden mt-8">
            <div className="h-full bg-gradient-to-r from-tn-primary to-purple-500 animate-[loading_3s_ease-out_forwards]"></div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center animate-fade-in opacity-0" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Created for the Students of Tamil Nadu</p>
        <p className="text-white font-bold text-sm tracking-wide bg-white/5 px-4 py-2 rounded-full border border-white/5 backdrop-blur-sm">
            Developed by <span className="text-tn-primary">Mohamed Mydeen</span>
        </p>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-tn-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default SplashScreen;
