import React, { useState, useEffect } from 'react';
import { AlertCircle, X, Clock } from 'lucide-react';

const ErrorAlert = ({ message, onClose }) => {
  const [countdown, setCountdown] = useState(60);
  const [isRateLimit, setIsRateLimit] = useState(false);

  useEffect(() => {
    // Check if it's a rate limit error
    if (message && message.toLowerCase().includes('rate limit')) {
      setIsRateLimit(true);
      
      // Start countdown
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [message]);

  return (
    <div className={`border rounded-lg p-4 flex items-start justify-between ${
      isRateLimit ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'
    }`}>
      <div className="flex items-start space-x-3">
        {isRateLimit ? (
          <Clock className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
        ) : (
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
        )}
        <div>
          <h4 className={`font-semibold ${isRateLimit ? 'text-yellow-800' : 'text-red-800'}`}>
            {isRateLimit ? 'Rate Limit Reached' : 'Error'}
          </h4>
          <p className={`text-sm mt-1 ${isRateLimit ? 'text-yellow-700' : 'text-red-700'}`}>
            {message}
          </p>
          {isRateLimit && countdown > 0 && (
            <div className="mt-3 bg-yellow-100 rounded-lg p-3">
              <p className="text-sm font-semibold text-yellow-900">
                ⏳ Please wait: <span className="text-2xl">{countdown}s</span>
              </p>
              <p className="text-xs text-yellow-700 mt-1">
                Free tier: 60 requests/minute. Try again after countdown.
              </p>
            </div>
          )}
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${isRateLimit ? 'text-yellow-600 hover:text-yellow-800' : 'text-red-600 hover:text-red-800'} transition-colors`}
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;