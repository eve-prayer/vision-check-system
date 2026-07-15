import { useState } from 'react';
import { Maximize, Menu } from 'lucide-react';

interface CentralFoveaSuppressionExamProps {
  onComplete: () => void;
}

export default function CentralFoveaSuppressionExam({ onComplete }: CentralFoveaSuppressionExamProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isMoving, setIsMoving] = useState(false);

  const handleOptionSelect = (option: string) => {
    setSelectedOptions((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  };

  const handleMove = () => {
    setIsMoving(!isMoving);
  };

  const handleResult = () => {
    onComplete();
  };

  return (
    <div className="h-screen bg-gray-500 flex items-center justify-center relative cursor-default">
      <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 hover:bg-white transition-colors cursor-pointer">
        <Maximize className="w-4 h-4" />
        全屏
      </button>

      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center hover:bg-white transition-colors cursor-pointer">
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-black font-medium">
        0.8米
      </div>

      <div className={`relative transition-transform ${isMoving ? 'animate-pulse' : ''}`}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <rect x="5" y="5" width="90" height="90" fill="none" stroke="#333" strokeWidth="2" />
          
          <g transform="translate(50, 50) scale(-1, 1)">
            <line x1="-30" y1="-30" x2="-30" y2="30" stroke="#333" strokeWidth="4" strokeLinecap="round" />
            <line x1="-30" y1="-30" x2="10" y2="-30" stroke="#333" strokeWidth="4" strokeLinecap="round" />
            <line x1="-30" y1="0" x2="10" y2="0" stroke="#333" strokeWidth="4" strokeLinecap="round" />
            <line x1="-30" y1="30" x2="10" y2="30" stroke="#333" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <div className="absolute bottom-12 right-8">
        <button
          onClick={handleMove}
          className={`w-full px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer ${isMoving ? 'bg-gray-200' : ''}`}
        >
          移动
        </button>
        
        <div className="mt-4 flex items-center gap-3">
          <span className="text-gray-400 text-sm">我看到了:</span>
          {['L', 'E', 'F'].map((option) => (
            <label key={option} className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={() => handleOptionSelect(option)}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-black text-sm inline-block" style={{ transform: 'scaleX(-1)', fontSize: '16px', fontWeight: 'bold' }}>{option}</span>
            </label>
          ))}
        </div>
        
        <button
          onClick={handleResult}
          className="mt-4 w-full px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
        >
          结果
        </button>
      </div>
    </div>
  );
}
