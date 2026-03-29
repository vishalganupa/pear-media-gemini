import React from 'react';
import { Download } from 'lucide-react';

const ImageCard = ({ imageUrl, title, description }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${title.replace(/\s+/g, '_')}.png`;
    link.click();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
      <div className="relative group">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-auto object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={handleDownload}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-blue-600 px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-blue-50 shadow-lg font-semibold"
          >
            <Download className="h-5 w-5" />
            <span>Download Image</span>
          </button>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 text-gray-800">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
        )}
      </div>
    </div>
  );
};

export default ImageCard;