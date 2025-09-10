import React, { useState, useEffect } from 'react';
import { Lock, Unlock } from 'lucide-react';
import LevelPopup from './LevelPopup';

interface Level {
  id: number;
  unlockTime: string;
  displayTime: string;
  title: string;
  isUnlocked: boolean;
}

const SurprisesSection: React.FC = () => {
  const [levels, setLevels] = useState<Level[]>([
    { id: 1, unlockTime: '00:30', displayTime: '12:30 AM', title: 'Level 1', isUnlocked: false },
    { id: 2, unlockTime: '06:30', displayTime: '6:30 AM', title: 'Level 2', isUnlocked: false },
    { id: 3, unlockTime: '08:00', displayTime: '8:00 AM', title: 'Level 3', isUnlocked: false },
    { id: 4, unlockTime: '12:00', displayTime: '12:00 PM', title: 'Level 4', isUnlocked: false },
    { id: 5, unlockTime: '18:30', displayTime: '6:30 PM', title: 'Level 5', isUnlocked: false },
    { id: 6, unlockTime: '20:30', displayTime: '8:30 PM', title: 'Level 6', isUnlocked: false },
    { id: 7, unlockTime: '22:30', displayTime: '10:30 PM', title: 'Level 7', isUnlocked: false },
  ]);
  
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [newlyUnlocked, setNewlyUnlocked] = useState<number[]>([]);

  useEffect(() => {
    const checkUnlocks = () => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      setLevels(prevLevels => 
        prevLevels.map(level => {
          const wasLocked = !level.isUnlocked;
          const shouldUnlock = currentTime >= level.unlockTime;
          
          if (wasLocked && shouldUnlock) {
            setNewlyUnlocked(prev => [...prev, level.id]);
            setTimeout(() => {
              setNewlyUnlocked(prev => prev.filter(id => id !== level.id));
            }, 2000);
          }
          
          return {
            ...level,
            isUnlocked: shouldUnlock
          };
        })
      );
    };

    checkUnlocks();
    const interval = setInterval(checkUnlocks, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleLevelClick = (levelId: number, isUnlocked: boolean) => {
    if (isUnlocked) {
      setSelectedLevel(levelId);
    }
  };

  return (
    <div className="py-8 px-4">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
        Surprises
      </h2>
      
      <div className="max-w-sm mx-auto space-y-4">
        {levels.map((level) => (
          <div
            key={level.id}
            onClick={() => handleLevelClick(level.id, level.isUnlocked)}
            className={`
              flex items-center justify-between p-4 rounded-2xl cursor-pointer
              transition-all duration-300 shadow-lg
              ${level.isUnlocked 
                ? 'bg-gradient-to-r from-green-100 to-green-200 hover:scale-105 border-2 border-green-300' 
                : 'bg-gradient-to-r from-gray-100 to-gray-200 border-2 border-gray-300'
              }
              ${newlyUnlocked.includes(level.id) ? 'animate-bounce scale-105' : ''}
            `}
          >
            <div className="flex items-center space-x-4">
              <div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  transition-all duration-300 shadow-md
                  ${level.isUnlocked 
                    ? 'bg-gradient-to-br from-green-400 to-green-600' 
                    : 'bg-gradient-to-br from-gray-400 to-gray-600'
                  }
                `}
              >
                {level.isUnlocked ? (
                  <Unlock className="w-5 h-5 text-white" />
                ) : (
                  <Lock className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{level.title}</h3>
                <p className="text-sm text-gray-600">{level.displayTime}</p>
              </div>
            </div>
            <div className={`
              px-3 py-1 rounded-full text-xs font-medium
              ${level.isUnlocked 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-400 text-white'
              }
            `}>
              {level.isUnlocked ? 'Unlocked' : 'Locked'}
            </div>
          </div>
        ))}
      </div>

      {selectedLevel && (
        <LevelPopup
          levelId={selectedLevel}
          onClose={() => setSelectedLevel(null)}
        />
      )}
    </div>
  );
};

export default SurprisesSection;