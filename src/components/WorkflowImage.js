import React, { useState } from 'react';
import { Upload, Scan, Wand2, Image as ImageIcon } from 'lucide-react';
import { analyzeImageWithGemini, generateVariationWithGemini, fileToBase64 } from '../utils/geminiAPI-mock';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';
import ImageCard from './ImageCard';

const WorkflowImage = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [variationImage, setVariationImage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, JPEG)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    setError('');
    setUploadedImage(file);
    
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!uploadedImage) {
      setError('Please upload an image first');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      const base64 = await fileToBase64(uploadedImage);
      const analysisResult = await analyzeImageWithGemini(base64);
      setAnalysis(analysisResult);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateVariation = async () => {
    setIsGenerating(true);
    setError('');

    try {
      const base64 = await fileToBase64(uploadedImage);
      const variation = await generateVariationWithGemini(analysis, base64);
      setVariationImage(variation);
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setUploadedImage(null);
    setImagePreview('');
    setAnalysis(null);
    setVariationImage('');
    setStep(1);
    setError('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">🖼️ Image Analysis & Variation</h2>
        <p className="text-purple-100">Upload an image to analyze and create artistic variations</p>
      </div>

      {/* Error Alert */}
      {error && (
        <ErrorAlert message={error} onClose={() => setError('')} />
      )}

      {/* Step 1: Upload Image */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
            step >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            1
          </div>
          <h3 className="text-xl font-bold">Upload Image</h3>
        </div>

        {!imagePreview ? (
          <label className="flex flex-col items-center justify-center w-full h-80 border-2 border-dashed border-purple-300 rounded-lg cursor-pointer hover:bg-purple-50 transition-all">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="h-16 w-16 text-purple-400 mb-4" />
              <p className="mb-2 text-lg font-semibold text-gray-700">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-gray-500">PNG, JPG or JPEG (MAX. 5MB)</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileUpload}
              disabled={step > 1}
            />
          </label>
        ) : (
          <div className="space-y-4">
            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={imagePreview}
                alt="Uploaded preview"
                className="w-full h-auto max-h-96 object-contain bg-gray-100"
              />
            </div>
            {step === 1 && (
              <div className="flex space-x-3">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 bg-purple-600 text-white py-4 px-6 rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all font-semibold text-lg shadow-lg"
                >
                  {isAnalyzing ? (
                    <LoadingSpinner message="Analyzing image with Gemini Vision..." />
                  ) : (
                    <>
                      <Scan className="h-6 w-6" />
                      <span>Analyze with Gemini AI</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-semibold"
                >
                  Change
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Step 2: Analysis Results */}
      {step >= 2 && analysis && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
              step >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
            <h3 className="text-xl font-bold">🔍 Gemini Analysis Results</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2 flex items-center">
                <ImageIcon className="h-5 w-5 mr-2" />
                Main Subject
              </h4>
              <p className="text-gray-700">{analysis.mainSubject}</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2">🎨 Artistic Style</h4>
              <p className="text-gray-700">{analysis.artisticStyle}</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2">💡 Lighting</h4>
              <p className="text-gray-700">{analysis.lighting}</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2">😊 Mood</h4>
              <p className="text-gray-700">{analysis.mood}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2">📐 Composition</h4>
              <p className="text-gray-700">{analysis.composition}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200">
              <h4 className="font-bold text-purple-900 mb-2">📸 Technical Details</h4>
              <p className="text-gray-700">{analysis.technicalDetails}</p>
            </div>
            
            {analysis.colorPalette && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200 md:col-span-2">
                <h4 className="font-bold text-purple-900 mb-3">🌈 Color Palette</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.colorPalette.map((color, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm border border-purple-200"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {analysis.keyElements && analysis.keyElements.length > 0 && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border-2 border-purple-200 md:col-span-2">
                <h4 className="font-bold text-purple-900 mb-3">🔑 Key Elements</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.keyElements.map((element, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-semibold shadow-sm"
                    >
                      {element}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {step === 2 && (
            <button
              onClick={handleGenerateVariation}
              disabled={isGenerating}
              className="mt-6 w-full bg-pink-600 text-white py-4 px-6 rounded-lg hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all font-semibold text-lg shadow-lg"
            >
              {isGenerating ? (
                <LoadingSpinner message="Generating artistic variation..." />
              ) : (
                <>
                  <Wand2 className="h-6 w-6" />
                  <span>Generate Style Variation</span>
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Step 3: Variation Result */}
      {step >= 3 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-pink-600 text-white font-bold">
              3
            </div>
            <h3 className="text-xl font-bold">✨ Style Variation Result</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-3 text-gray-700 text-lg flex items-center">
                <span className="mr-2">📷</span>
                Original Image
              </h4>
              <div className="rounded-lg overflow-hidden shadow-lg border-2 border-gray-200">
                <img
                  src={imagePreview}
                  alt="Original"
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-gray-700 text-lg flex items-center">
                <span className="mr-2">✨</span>
                AI Variation
              </h4>
              <ImageCard
                imageUrl={variationImage}
                title="Artistic Variation"
                description={`Based on: ${analysis.artisticStyle}`}
              />
            </div>
          </div>

          <button
            onClick={handleReset}
            className="mt-6 w-full bg-purple-600 text-white py-4 px-6 rounded-lg hover:bg-purple-700 transition-all font-semibold text-lg shadow-lg"
          >
            Analyze Another Image
          </button>
        </div>
      )}
    </div>
  );
};

export default WorkflowImage;