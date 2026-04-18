import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-auto py-6 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>© {new Date().getFullYear()} CollegeGenius. Built for Students.</p>
        <p className="mt-2 font-medium text-tn-primary">Developed by Mohamed Mydeen</p>
      </div>
    </footer>
  );
};

export default Footer;
