import React, { useState, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimated(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div 
        className={`transition-all duration-1000 ease-out ${
          isAnimated 
            ? 'transform scale-100 opacity-100' 
            : 'transform scale-0 opacity-0'
        }`}
        style={{
          animation: isAnimated ? 'bounceIn 0.8s ease-out' : 'none'
        }}
      >
        <div className="w-48 h-48 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center mb-4 shadow-lg">
          <div className="text-6xl">🎁</div>
        </div>
      </div>
      <style jsx>{`
        @keyframes bounceIn {
          0% { transform: scale(0); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;