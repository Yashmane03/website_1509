import React, { useState, useEffect } from 'react';
import { X, RotateCw } from 'lucide-react';

interface LevelPopupProps {
  levelId: number;
  onClose: () => void;
}

const LevelPopup: React.FC<LevelPopupProps> = ({ levelId, onClose }) => {
  const [scratchProgress, setScratchProgress] = useState(0);
  const [isScratching, setIsScratching] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showGiftMessage, setShowGiftMessage] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [fallingMessages, setFallingMessages] = useState<Array<{id: number, text: string, left: number}>>([]);

  const handleScratchStart = () => {
    setIsScratching(true);
  };

  const handleScratchEnd = () => {
    setIsScratching(false);
  };

  const handleScratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching) return;
    
    e.preventDefault();
    setScratchProgress(prev => Math.min(prev + 8, 100));
  };

  const handleSpinWheel = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setIsSpinning(false);
    }, 3000);
  };

  const handleDontKnow = () => {
    setShowGiftMessage(true);
  };

  const showFallingMessages = () => {
    setShowMessages(true);
    const messages = [
      "You snore like a bear 🐻", "You steal my fries 🍟", "You're always late ⏰",
      "You hog the remote 📺", "You leave dishes everywhere 🍽️", "You sing off-key 🎵",
      "You're too competitive 🏆", "You tell bad jokes 😄", "You're stubborn 😤",
      "You leave lights on 💡", "But I love you anyway 💕"
    ];
    
    messages.forEach((text, index) => {
      setTimeout(() => {
        const newMessage = {
          id: Date.now() + index,
          text,
          left: Math.random() * 80 + 10
        };
        setFallingMessages(prev => [...prev, newMessage]);
        
        setTimeout(() => {
          setFallingMessages(prev => prev.filter(msg => msg.id !== newMessage.id));
        }, 4000);
      }, index * 200);
    });
  };

  const renderLevelContent = () => {
    switch (levelId) {
      case 1:
        return (
          <div className="text-center p-6">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-bold mb-4">Video Edit Surprise!</h3>
            <p className="text-gray-600">You will receive a special video edit created just for you!</p>
          </div>
        );
      
      case 2:
        return (
          <div className="text-center p-6">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-xl font-bold mb-4">Free Ride!</h3>
            <p className="text-gray-600">Let's go! You just got a free ride to college, but don't make it a habit! 😊</p>
          </div>
        );
      
      case 3:
        return (
          <div className="text-center p-6">
            <h3 className="text-xl font-bold mb-4">Scratch to Reveal!</h3>
            <div 
              className="relative w-48 h-32 mx-auto bg-gray-300 rounded-lg cursor-pointer overflow-hidden"
              onMouseDown={handleScratchStart}
              onMouseUp={handleScratchEnd}
              onMouseLeave={handleScratchEnd}
              onMouseMove={handleScratch}
              onTouchStart={handleScratchStart}
              onTouchEnd={handleScratchEnd}
              onTouchMove={handleScratch}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🍫</div>
                  <p className="text-sm text-white font-semibold">You've got chocolate!</p>
                </div>
              </div>
              <div 
                className="absolute inset-0 bg-gray-500 transition-opacity duration-300"
                style={{ 
                  opacity: Math.max(0, (100 - scratchProgress) / 100),
                  background: 'repeating-linear-gradient(45deg, #666 0px, #666 10px, #999 10px, #999 20px)'
                }}
              >
                <div className="flex items-center justify-center h-full text-white">
                  {scratchProgress === 0 ? 'Hold & Scratch!' : 'Keep scratching...'}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="text-center p-6">
            <div className="text-6xl mb-4">❓</div>
            <h3 className="text-xl font-bold mb-4">Guess What Time It Is!</h3>
            {!showGiftMessage ? (
              <button
                onClick={handleDontKnow}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200"
              >
                I don't know
              </button>
            ) : (
              <div>
                <div className="text-6xl mb-4">🎁</div>
                <p className="text-2xl font-bold text-pink-600">Gift Time!</p>
              </div>
            )}
          </div>
        );
      
      case 5:
        return (
          <div className="text-center p-6">
            <h3 className="text-xl font-bold mb-4">Spin the Wheel!</h3>
            <div className="relative w-48 h-48 mx-auto mb-4">
              <div 
                className={`w-full h-full rounded-full bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 transition-transform duration-3000 ease-out ${
                  isSpinning ? 'rotate-[1800deg]' : ''
                }`}
                style={{
                  background: 'conic-gradient(from 0deg, #ef4444, #eab308, #22c55e, #3b82f6, #8b5cf6, #ef4444)'
                }}
              >
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-2xl">🎯</div>
              </div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 text-2xl">
                ▼
              </div>
            </div>
            <button
              onClick={handleSpinWheel}
              disabled={isSpinning}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50"
            >
              {isSpinning ? 'Spinning...' : 'Spin!'}
            </button>
          </div>
        );
      
      case 6:
        return (
          <div className="text-center p-6 relative">
            <h3 className="text-xl font-bold mb-4">100 Reasons</h3>
            {!showMessages ? (
              <button
                onClick={showFallingMessages}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200"
              >
                Click below to know 100 reasons why I hate you
              </button>
            ) : (
              <div className="text-gray-600">Watch the messages fall! 💕</div>
            )}
            
            {fallingMessages.map(message => (
              <div
                key={message.id}
                className="absolute bg-pink-100 border border-pink-300 rounded px-3 py-1 text-sm animate-bounce"
                style={{
                  left: `${message.left}%`,
                  top: '-20px',
                  animation: 'fallDown 4s linear forwards'
                }}
              >
                {message.text}
              </div>
            ))}
          </div>
        );
      
      case 7:
        return (
          <div className="text-center p-6">
            <div className="text-6xl mb-4">📖</div>
            <h3 className="text-xl font-bold mb-4">The Story Behind This App</h3>
            <button
              onClick={() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200"
            >
              Watch the Story
            </button>
          </div>
        );
      
      default:
        return <div>Content not found</div>;
    }
  };

  return (
    <>
      <style jsx>{`
        @keyframes fallDown {
          0% { top: -20px; opacity: 1; }
          100% { top: 400px; opacity: 0; }
        }
      `}</style>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-md mx-4 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          {renderLevelContent()}
        </div>
      </div>
    </>
  );
};

export default LevelPopup;