import { useState } from 'react';
import { Maximize, Menu } from 'lucide-react';

interface StereopsisExamProps {
  onComplete: () => void;
}

export default function StereopsisExam({ onComplete }: StereopsisExamProps) {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [passedLevels, setPassedLevels] = useState(0);

  const generateNoisePattern = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    for (let i = 0; i < canvas.width; i++) {
      for (let j = 0; j < canvas.height; j++) {
        const gray = Math.random() > 0.5 ? 255 : 0;
        ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray})`;
        ctx.fillRect(i, j, 1, 1);
      }
    }
    return canvas.toDataURL();
  };

  const handleDirectionClick = (direction: string) => {
    setPassedLevels((prev) => prev + 1);
    if (currentLevel >= 4) {
      setTimeout(() => onComplete(), 300);
    } else {
      setCurrentLevel((prev) => prev + 1);
    }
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
        距离0.8米，等级：{currentLevel}
      </div>

      <div className="relative">
        <img
          src={generateNoisePattern()}
          alt="噪点图案"
          className="w-[200px] h-[200px] object-cover"
        />
      </div>

      <div className="absolute bottom-12 right-8">
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={() => handleDirectionClick('up')}
            className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            上
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => handleDirectionClick('left')}
              className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              左
            </button>
            <button
              onClick={() => handleDirectionClick('down')}
              className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              下
            </button>
            <button
              onClick={() => handleDirectionClick('right')}
              className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              右
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <span className="text-black text-sm">通过等级: {passedLevels}</span>
          <button
            onClick={handleResult}
            className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            结果
          </button>
        </div>
      </div>
    </div>
  );
}
