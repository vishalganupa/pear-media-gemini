import React from 'react';
import { Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Pear Media Lab
              </h1>
              <p className="text-xs text-gray-500">Powered by Google Gemini AI</p>
            </div>
          </div>
          <div className="hidden md:block">
  <span className="text-sm font-medium text-gray-600 bg-blue-50 px-4 py-2 rounded-full">
    🚀 Gemini 2.0 Flash
  </span>
</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;