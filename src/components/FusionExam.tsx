import { useState, useEffect } from 'react';
import { Maximize, Menu } from 'lucide-react';

interface FusionExamProps {
  onComplete: () => void;
}

export default function FusionExam({ onComplete }: FusionExamProps) {
  const [isRotating, setIsRotating] = useState(false);
  const [isFlickering, setIsFlickering] = useState(false);
  const [gearRotation, setGearRotation] = useState(0);
  const [flickerPhase, setFlickerPhase] = useState(0);
  const [splitOffset, setSplitOffset] = useState(0);

  useEffect(() => {
    let rotationInterval: number | undefined;
    if (isRotating) {
      rotationInterval = window.setInterval(() => {
        setGearRotation((prev) => (prev + 2) % 360);
      }, 50);
    }
    return () => {
      if (rotationInterval) clearInterval(rotationInterval);
    };
  }, [isRotating]);

  useEffect(() => {
    let flickerInterval: number | undefined;
    if (isFlickering) {
      flickerInterval = window.setInterval(() => {
        setFlickerPhase((prev) => (prev + 1) % 2);
      }, 500);
    }
    return () => {
      if (flickerInterval) clearInterval(flickerInterval);
    };
  }, [isFlickering]);

  const handleConverge = () => {
    const step = (current: number) => {
      if (current <= 0) {
        setSplitOffset(0);
        return;
      }
      setSplitOffset(current - 2);
      requestAnimationFrame(() => step(current - 2));
    };
    step(splitOffset);
  };

  const handleDiverge = () => {
    setSplitOffset(80);
  };

  const handleToggleRotation = () => {
    setIsRotating(!isRotating);
  };

  const handleToggleFlicker = () => {
    setIsFlickering(!isFlickering);
  };

  const handleNext = () => {
    onComplete();
  };

  return (
    <div className="h-screen bg-gray-500 flex flex-col items-center justify-center relative cursor-default">
      <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 hover:bg-white transition-colors cursor-pointer">
        <Maximize className="w-4 h-4" />
        全屏
      </button>

      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center hover:bg-white transition-colors cursor-pointer">
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-black font-medium text-lg">
        现在检查分开
      </div>

      <div className="w-[600px] h-[1px] bg-black mb-20" />

      <div className="relative" style={{ opacity: isFlickering && flickerPhase === 0 ? 1 : 0.3 }}>
        <svg width="200" height="100" viewBox="0 0 200 100">
          <g transform={`translate(${100 - splitOffset}, 50) rotate(${gearRotation})`}>
            <circle cx="0" cy="0" r="30" fill="none" stroke="#333" strokeWidth="8" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="#333" strokeWidth="4" />
            
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <rect x="-4" y="-38" width="8" height="12" fill="#333" rx="1" />
              </g>
            ))}
          </g>

          <g transform={`translate(${100 + splitOffset}, 50) rotate(${gearRotation})`}>
            <circle cx="0" cy="0" r="30" fill="none" stroke="#333" strokeWidth="8" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="#333" strokeWidth="4" />
            
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <rect x="-4" y="-38" width="8" height="12" fill="#333" rx="1" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="w-[600px] h-[1px] bg-black mt-20" />

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
        <div className="flex gap-4 mb-4">
          <button
            onClick={handleConverge}
            className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            ←辐辏
          </button>
          <button
            onClick={handleDiverge}
            className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            分开→
          </button>
        </div>
        <p className="text-gray-400 text-xs text-center">
          平移模式操作提示：点击一次自动移动，长按持续移动
        </p>
      </div>

      <div className="absolute bottom-20 right-8">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              onClick={handleToggleRotation}
              className={`px-6 py-2 rounded-lg transition-colors cursor-pointer ${isRotating ? 'bg-gray-200' : 'bg-gray-300 hover:bg-gray-200'} text-black`}
            >
              开启旋转
            </button>
            <button
              onClick={handleToggleFlicker}
              className={`px-6 py-2 rounded-lg transition-colors cursor-pointer ${isFlickering ? 'bg-gray-200' : 'bg-gray-300 hover:bg-gray-200'} text-black`}
            >
              闪烁模式
            </button>
          </div>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer w-full"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
