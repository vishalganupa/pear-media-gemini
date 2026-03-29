import React, { useState } from 'react';
import { enhancePromptWithGemini, generateImageWithGemini } from '../utils/geminiAPI-mock';
import { Wand2, Check, Image as ImageIcon, Edit3 } from 'lucide-react';
import ErrorAlert from './ErrorAlert';
import ImageCard from './ImageCard';

const WorkflowText = () => {
  const [userPrompt, setUserPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [editablePrompt, setEditablePrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const handleEnhance = async () => {
    if (!userPrompt.trim()) {
      setError('Please enter a prompt first');
      return;
    }

    setIsEnhancing(true);
    setError('');

    try {
      console.log('Enhancing prompt:', userPrompt); // Debug log
      const enhanced = await enhancePromptWithGemini(userPrompt);
      console.log('Enhanced result:', enhanced); // Debug log
      
      setEnhancedPrompt(enhanced);
      setEditablePrompt(enhanced);
      setStep(2);
    } catch (err) {
      console.error('Enhancement error:', err); // Debug log
      setError(err.message || 'Failed to enhance prompt');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!editablePrompt.trim()) {
      setError('Please provide a prompt to generate from');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      console.log('Generating image from:', editablePrompt); // Debug log
      const imageUrl = await generateImageWithGemini(editablePrompt);
      console.log('Generated image URL:', imageUrl); // Debug log
      
      setGeneratedImage(imageUrl);
      setStep(3);
    } catch (err) {
      console.error('Generation error:', err); // Debug log
      setError(err.message || 'Failed to generate image');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setUserPrompt('');
    setEnhancedPrompt('');
    setEditablePrompt('');
    setGeneratedImage('');
    setStep(1);
    setError('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">📝 Text-to-Image Workflow</h2>
        <p className="text-blue-100">Transform your ideas into visual representations with AI assistance</p>
      </div>

      {/* Error Alert */}
      {error && (
        <ErrorAlert message={error} onClose={() => setError('')} />
      )}

      {/* Debug Info (Remove after fixing) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="bg-gray-100 rounded p-4 text-xs font-mono">
          <p>Step: {step}</p>
          <p>User Prompt: {userPrompt}</p>
          <p>Enhanced Prompt: {enhancedPrompt}</p>
          <p>Editable Prompt: {editablePrompt}</p>
        </div>
      )}

      {/* Step 1: User Input */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
            step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            1
          </div>
          <h3 className="text-xl font-bold">Enter Your Idea</h3>
        </div>
        
        <textarea
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="Example: A serene lake at sunset with mountains in the background"
          className="w-full p-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
          rows="4"
          disabled={step > 1}
        />

        {step === 1 && (
          <button
            onClick={handleEnhance}
            disabled={isEnhancing || !userPrompt.trim()}
            className="mt-4 w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all font-semibold text-lg shadow-lg"
          >
            {isEnhancing ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                <span>Enhancing with Gemini AI...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-6 w-6" />
                <span>Enhance with Gemini AI</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Step 2: Review Enhanced Prompt */}
      {step >= 2 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
            <h3 className="text-xl font-bold">Review & Edit Enhanced Prompt</h3>
          </div>

          {/* Original Input Display */}
          <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4 mb-4">
            <p className="text-sm font-semibold text-blue-900 mb-2">📌 Original Input:</p>
            <p className="text-gray-700 italic">"{userPrompt}"</p>
          </div>

          {/* Enhanced Prompt Display */}
          {enhancedPrompt && (
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-4 mb-4">
              <p className="text-sm font-semibold text-green-900 mb-2">✨ AI Enhanced Version:</p>
              <p className="text-gray-700">{enhancedPrompt}</p>
            </div>
          )}

          {/* Editable Textarea */}
          <div className="mb-4">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
              <Edit3 className="h-4 w-4" />
              <span>Edit if needed:</span>
            </label>
            <textarea
              value={editablePrompt}
              onChange={(e) => setEditablePrompt(e.target.value)}
              className="w-full p-4 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="6"
              disabled={step > 2}
              placeholder="Edit your enhanced prompt here..."
            />
            <p className="text-xs text-gray-500 mt-1">
              {editablePrompt.length} characters
            </p>
          </div>

          {step === 2 && (
            <div className="flex space-x-3">
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !editablePrompt.trim()}
                className="flex-1 bg-green-600 text-white py-4 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all font-semibold text-lg shadow-lg"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Creating visualization...</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-6 w-6" />
                    <span>Generate Visualization</span>
                  </>
                )}
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-semibold"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Generated Result */}
      {step >= 3 && generatedImage && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-600 text-white font-bold">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">✅ Generated Result</h3>
          </div>

          <ImageCard
            imageUrl={generatedImage}
            title="AI Generated Visualization"
            description={editablePrompt}
          />

          <button
            onClick={handleReset}
            className="mt-6 w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-all font-semibold text-lg shadow-lg"
          >
            Create Another Visualization
          </button>
        </div>
      )}
    </div>
  );
};

export default WorkflowText;