import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface GuidelinesPopupProps {
  onClose: () => void;
}

const GuidelinesPopup: React.FC<GuidelinesPopupProps> = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleGotIt = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 transform transition-all duration-300">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full mb-4">
            <Heart className="w-8 h-8 text-pink-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Guidelines</h2>
        </div>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700">Each surprise unlocks at a specific time throughout the day</p>
          </div>
          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700">Check back regularly to discover new content and activities</p>
          </div>
          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700">Each level has something special waiting for you</p>
          </div>
          <div className="flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700">Enjoy the journey and have fun exploring!</p>
          </div>
        </div>
        
        <button
          onClick={handleGotIt}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200"
        >
          Got it! 💖
        </button>
      </div>
    </div>
  );
};

export default GuidelinesPopup;