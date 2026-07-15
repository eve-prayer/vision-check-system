import { useState, useEffect } from 'react';
import { Maximize, Menu } from 'lucide-react';

interface PeripheralSuppressionExamProps {
  onComplete: () => void;
}

export default function PeripheralSuppressionExam({ onComplete }: PeripheralSuppressionExamProps) {
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>([]);
  const [isFlickering, setIsFlickering] = useState(false);
  const [flickerPattern, setFlickerPattern] = useState<string>('');
  const [flickerPhase, setFlickerPhase] = useState(0);

  useEffect(() => {
    if (isFlickering) {
      const interval = setInterval(() => {
        setFlickerPhase((prev) => (prev + 1) % 2);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isFlickering]);

  const handleBlockSelect = (block: string) => {
    setSelectedBlocks((prev) =>
      prev.includes(block) ? prev.filter((b) => b !== block) : [...prev, block]
    );
  };

  const handleButtonClick = (type: string) => {
    if (type === 'confirm') {
      onComplete();
    } else if (type === 'cannot') {
      onComplete();
    } else {
      setFlickerPattern(type);
      setIsFlickering(!isFlickering);
    }
  };

  const getBlockOpacity = (blockNum: number): number => {
    if (!isFlickering) return 1;

    const showBlocks = {
      '14': [1, 4],
      '23': [2, 3],
      '14_flicker': [1, 4],
      '23_flicker': [2, 3],
    };

    const blocksToShow = showBlocks[flickerPattern] || [];
    const shouldShow = blocksToShow.includes(blockNum);

    return flickerPhase === 0 && shouldShow ? 1 : flickerPhase === 1 && !shouldShow ? 1 : 0.2;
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

      <div className="relative">
        <div className="flex justify-center gap-40 mb-4 text-lg font-bold text-black">
          <span>左眼</span>
          <span>右眼</span>
        </div>

        <div className="relative w-[400px] h-[400px] border-2 border-white">
          <div className="absolute top-2 left-2 text-white/70 text-sm">1</div>
          <div className="absolute top-2 right-2 text-white/70 text-sm">2</div>
          <div className="absolute bottom-2 left-2 text-white/70 text-sm">3</div>
          <div className="absolute bottom-2 right-2 text-white/70 text-sm">4</div>

          <svg className="absolute w-full h-full" viewBox="0 0 400 400">
            <defs>
              <pattern id="stripePattern" patternUnits="userSpaceOnUse" width="8" height="8">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#333" strokeWidth="2" />
              </pattern>
            </defs>

            <rect x="60" y="60" width="100" height="100" fill="url(#stripePattern)" opacity={getBlockOpacity(1)} />
            <rect x="240" y="60" width="100" height="100" fill="url(#stripePattern)" opacity={getBlockOpacity(2)} />
            <rect x="60" y="240" width="100" height="100" fill="url(#stripePattern)" opacity={getBlockOpacity(3)} />
            <rect x="240" y="240" width="100" height="100" fill="url(#stripePattern)" opacity={getBlockOpacity(4)} />

            <line x1="200" y1="150" x2="200" y2="250" stroke="white" strokeWidth="3" strokeLinecap="round" />
            <line x1="150" y1="200" x2="250" y2="200" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        <div className="flex justify-center gap-40 mt-4 text-lg font-bold text-black">
          <span>右眼</span>
          <span>左眼</span>
        </div>
      </div>

      <div className="absolute bottom-20 right-8">
        <p className="text-black font-medium mb-3">请选择你看到的方块</p>
        <div className="grid grid-cols-2 gap-2">
          {['左-1', '右-2', '右-3', '左-4'].map((block) => (
            <label key={block} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBlocks.includes(block)}
                onChange={() => handleBlockSelect(block)}
                className="w-5 h-5 rounded cursor-pointer"
              />
              <span className="text-black text-sm">{block}</span>
            </label>
          ))}
        </div>
        <button
          onClick={() => handleButtonClick('confirm')}
          className="mt-4 w-full px-4 py-2 bg-gray-400 text-black rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
        >
          我看到这些方块
        </button>
      </div>

      <div className="absolute bottom-20 left-8 flex gap-2">
        <button
          onClick={() => handleButtonClick('cannot')}
          className="px-4 py-2 bg-gray-400 text-black rounded-lg hover:bg-gray-300 transition-colors cursor-pointer text-sm"
        >
          无法完成
        </button>
        <button
          onClick={() => handleButtonClick('14')}
          className={`px-4 py-2 rounded-lg transition-colors cursor-pointer text-sm ${isFlickering && flickerPattern === '14' ? 'bg-gray-300' : 'bg-gray-400 hover:bg-gray-300'} text-black`}
        >
          1,4/2,3交替
        </button>
        <button
          onClick={() => handleButtonClick('14_flicker')}
          className={`px-4 py-2 rounded-lg transition-colors cursor-pointer text-sm ${isFlickering && flickerPattern === '14_flicker' ? 'bg-gray-300' : 'bg-gray-400 hover:bg-gray-300'} text-black`}
        >
          1、4闪烁
        </button>
        <button
          onClick={() => handleButtonClick('23_flicker')}
          className={`px-4 py-2 rounded-lg transition-colors cursor-pointer text-sm ${isFlickering && flickerPattern === '23_flicker' ? 'bg-gray-300' : 'bg-gray-400 hover:bg-gray-300'} text-black`}
        >
          2、3闪烁
        </button>
      </div>
    </div>
  );
}
