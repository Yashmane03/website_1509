import React, { useState, useEffect } from 'react';

const TimerSection: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [message, setMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hour = currentTime.getHours();
    const minute = currentTime.getMinutes();
    
    if (hour >= 0 && hour < 6) {
      setMessage('Sweet dreams are made of moments like these ✨');
    } else if (hour >= 6 && hour < 12) {
      setMessage('Good morning, sunshine! Ready for surprises? 🌅');
    } else if (hour >= 12 && hour < 18) {
      setMessage('Afternoon magic is in the air! 🌟');
    } else {
      setMessage('Evening vibes and special surprises await! 🌙');
    }
  }, [currentTime]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="relative py-8 px-4">
      <div className="relative w-full max-w-sm mx-auto">
        <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 shadow-lg">
          <div className="text-center space-y-4">
            <div className="bg-white rounded-lg p-4 shadow-inner">
              <div className="text-3xl font-mono font-bold text-gray-800">
                {formatTime(currentTime)}
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              {message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerSection;