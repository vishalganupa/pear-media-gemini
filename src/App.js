import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WorkflowText from './components/WorkflowText';
import WorkflowImage from './components/WorkflowImage';
import { Type, Image } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('text');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Selector */}
        <div className="bg-white rounded-2xl shadow-xl p-2 mb-8 flex space-x-2">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl transition-all font-semibold ${
              activeTab === 'text'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Type className="h-6 w-6" />
            <span className="text-lg">Text Workflow</span>
          </button>
          
          <button
            onClick={() => setActiveTab('image')}
            className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl transition-all font-semibold ${
              activeTab === 'image'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Image className="h-6 w-6" />
            <span className="text-lg">Image Workflow</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="transition-all duration-300">
          {activeTab === 'text' ? <WorkflowText /> : <WorkflowImage />}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-700 font-semibold mb-2 text-lg">
              🚀 Powered by Google Gemini 1.5 Flash
            </p>
            <p className="text-sm text-gray-500">
              Advanced AI for Text Enhancement, Image Analysis & Creative Generation
            </p>
            <p className="text-xs text-gray-400 mt-4">
              © 2024 Pear Media Lab - AI Prototype Assignment
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;