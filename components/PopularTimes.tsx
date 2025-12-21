import React, { useState, useEffect } from 'react';
import { Users, Info } from 'lucide-react';

const DAYS = ['PO', 'ÚT', 'ST', 'ČT', 'PÁ', 'SO', 'NE'];
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0];

// Reálná data odhadnutá ze screenshotů (0-100)
const BUSY_DATA: Record<string, number[]> = {
  'PO': [30, 35, 20, 30, 35, 45, 55, 45, 40, 35, 15, 10, 10, 15, 25, 35],
  'ÚT': [5, 2, 12, 28, 55, 65, 40, 52, 58, 62, 55, 75, 70, 80, 55, 10],
  'ST': [0, 0, 40, 52, 52, 52, 58, 58, 45, 70, 60, 50, 40, 30, 45, 65],
  'ČT': [32, 38, 32, 52, 52, 52, 52, 48, 38, 48, 65, 78, 58, 48, 32, 38],
  'PÁ': [52, 48, 58, 58, 68, 48, 42, 25, 20, 15, 28, 28, 28, 28, 28, 38],
  'SO': [0, 0, 38, 42, 42, 38, 52, 58, 65, 55, 58, 52, 42, 48, 48, 42],
  'NE': [48, 42, 32, 65, 65, 58, 52, 48, 42, 38, 32, 48, 65, 65, 65, 48],
};

// Výchozí zvýrazněné časy ze screenshotů pro každý den
const DEFAULT_HOURS: Record<string, number> = {
  'PO': 15,
  'ÚT': 21,
  'ST': 18,
  'ČT': 20,
  'PÁ': 13,
  'SO': 15,
  'NE': 12,
};

const PopularTimes: React.FC = () => {
  const [activeDay, setActiveDay] = useState('PO');
  const [hoveredHour, setHoveredHour] = useState<number | null>(15);

  // Synchronizace výchozího času při změně dne
  useEffect(() => {
    setHoveredHour(DEFAULT_HOURS[activeDay]);
  }, [activeDay]);

  const getBusyText = (day: string, value: number) => {
    if (day === 'NE') return 'Obvykle nižší vytížení';
    if (day === 'ÚT' || day === 'ST') return 'Obvykle stálé vytížení';
    return 'Obvykle trochu rušno';
  };

  return (
    <div className="mt-8 pt-6 border-t border-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <h4 className="text-white font-bold text-sm">Oblíbené časy</h4>
        <Info size={14} className="text-gray-600 cursor-help" />
      </div>

      {/* Day Selector */}
      <div className="flex justify-between mb-6 border-b border-gray-800 pb-2">
        {DAYS.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`text-xs font-bold pb-2 px-1 transition-all relative ${
              activeDay === day 
                ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-orange' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Status Text */}
      <div className="text-center mb-6 min-h-[52px]">
        <div className="flex items-center justify-center gap-2 text-gray-300 text-sm mb-1">
          <Users size={16} className="text-[#8ab4f8]" />
          <span className="font-bold text-gray-200">
            {hoveredHour !== null ? `${hoveredHour}:00: ` : ''}
            <span className="font-normal text-gray-400">
              {getBusyText(activeDay, BUSY_DATA[activeDay][HOURS.indexOf(hoveredHour || 0)])}
            </span>
          </span>
        </div>
        <p className="text-gray-500 text-xs italic">
          {activeDay === 'NE' ? 'Čekání až 15 min' : 'Bez čekání'}
        </p>
      </div>

      {/* Chart */}
      <div className="relative h-20 flex items-end justify-between gap-1 px-1">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-[0.05]">
          <div className="w-full h-px bg-white"></div>
          <div className="w-full h-px bg-white"></div>
          <div className="w-full h-px bg-white"></div>
        </div>

        {BUSY_DATA[activeDay].map((value, idx) => {
          const hour = HOURS[idx];
          const isSelected = hoveredHour === hour;
          
          return (
            <div 
              key={idx}
              className="flex-1 group relative flex flex-col items-center justify-end h-full cursor-pointer"
              onMouseEnter={() => setHoveredHour(hour)}
            >
              <div 
                className={`w-full rounded-t-[3px] transition-all duration-300 ${
                  isSelected ? 'bg-[#8ab4f8]' : 'bg-[#5f6368]'
                }`}
                style={{ height: `${Math.max(value, 4)}%` }} // Minimální výška pro viditelnost
              ></div>
              
              {isSelected && (
                <div className="absolute -top-4 w-px h-[calc(100%+16px)] border-l border-dashed border-gray-600 pointer-events-none"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Time Labels */}
      <div className="flex justify-between mt-2 px-1 border-t border-gray-800/50 pt-1">
        {[9, 12, 15, 18, 21].map((label) => (
          <div key={label} className="flex flex-col items-center">
            <div className="w-px h-1 bg-gray-700 mb-1"></div>
            <span className="text-[10px] text-gray-500 font-medium">
              {label < 10 ? `0${label}` : label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularTimes;