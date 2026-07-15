import { useState, useRef, useEffect, useCallback } from 'react';
import { Maximize, Menu } from 'lucide-react';

type Stage = 'intro' | 'cross' | 'snowflake' | 'complete';

interface ExamRecord {
  dx: number;
  dy: number;
  distance: number;
}

interface PerceptionExamProps {
  onComplete: () => void;
}

export default function PerceptionExam({ onComplete }: PerceptionExamProps) {
  const [stage, setStage] = useState<Stage>('intro');
  const [mousePosition, setMousePosition] = useState({ x: 350, y: 250 });
  const [crossAttempts, setCrossAttempts] = useState(0);
  const [snowflakeAttempts, setSnowflakeAttempts] = useState(0);
  const [crossRecords, setCrossRecords] = useState<ExamRecord[]>([]);
  const [snowflakeRecords, setSnowflakeRecords] = useState<ExamRecord[]>([]);
  const [rotationAngle, setRotationAngle] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (stage === 'snowflake') {
      let angle = 0;
      const animate = () => {
        angle += 0.5;
        setRotationAngle(angle);
        animationRef.current = requestAnimationFrame(animate);
      };
      animate();
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [stage]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (stage !== 'cross' && stage !== 'snowflake') return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  }, [stage]);

  const handleClick = useCallback(() => {
    const centerX = 250;
    const centerY = 250;

    if (stage === 'cross') {
      const dx = mousePosition.x - centerX;
      const dy = mousePosition.y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const newRecords = [...crossRecords, { dx, dy, distance }];
      setCrossRecords(newRecords);
      const newAttempts = crossAttempts + 1;
      setCrossAttempts(newAttempts);
      if (newAttempts >= 2) {
        setTimeout(() => {
          setStage('snowflake');
          setMousePosition({ x: 350, y: 250 });
        }, 500);
      } else {
        setMousePosition({ x: 350, y: 250 });
      }
    } else if (stage === 'snowflake') {
      const dx = mousePosition.x - centerX;
      const dy = mousePosition.y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const newRecords = [...snowflakeRecords, { dx, dy, distance }];
      setSnowflakeRecords(newRecords);
      const newAttempts = snowflakeAttempts + 1;
      setSnowflakeAttempts(newAttempts);
      if (newAttempts >= 2) {
        setTimeout(() => {
          setStage('complete');
        }, 500);
      } else {
        setMousePosition({ x: 350, y: 250 });
      }
    }
  }, [stage, mousePosition, crossAttempts, crossRecords, snowflakeAttempts, snowflakeRecords]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }, [handleClick]);

  const handleStart = () => {
    setStage('cross');
    setMousePosition({ x: 350, y: 250 });
  };

  const handleNextExam = () => {
    onComplete();
  };

  const crossCursorUrl = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='41' height='41' viewBox='0 0 41 41'%3E%3Cline x1='20.5' y1='0.5' x2='20.5' y2='40.5' stroke='%23222' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='0.5' y1='20.5' x2='40.5' y2='20.5' stroke='%23222' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E") 20 20, crosshair`;

  const snowflakeCursorUrl = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='33' height='33' viewBox='0 0 33 33'%3E%3Cline x1='16.5' y1='3.5' x2='16.5' y2='29.5' stroke='white' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='3.5' y1='16.5' x2='29.5' y2='16.5' stroke='white' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='7.3' y1='7.3' x2='25.7' y2='25.7' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3Cline x1='25.7' y1='7.3' x2='7.3' y2='25.7' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='16.5' cy='16.5' r='5' fill='none' stroke='white' stroke-width='1.8'/%3E%3Ccircle cx='16.5' cy='16.5' r='2' fill='white'/%3E%3C/svg%3E") 16 16, auto`;

  const getCursorStyle = (): React.CSSProperties => {
    if (stage === 'cross') return { cursor: crossCursorUrl };
    if (stage === 'snowflake') return { cursor: snowflakeCursorUrl };
    return {};
  };

  return (
    <div
      ref={containerRef}
      className="h-screen bg-gray-500 flex flex-col items-center justify-center relative overflow-hidden select-none"
      style={getCursorStyle()}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <button
        className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 hover:bg-white transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <Maximize className="w-4 h-4" />
        全屏
      </button>

      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      <button
        className="absolute bottom-4 left-4 px-4 py-2 bg-white/60 rounded-lg text-sm text-gray-600 hover:bg-white/80 transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        无法完成
      </button>

      {stage === 'intro' && (
        <div className="bg-white rounded-2xl shadow-xl p-10 w-[520px] text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">静态知觉眼位检查</h2>
          <div className="text-sm text-gray-500 mb-2">
            <span className="text-[#1DA1A4] font-bold">1</span>
            <span> / 5</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 mb-8">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-1 rounded-full w-5 ${i === 0 ? 'bg-[#1DA1A4]' : 'bg-gray-200'}`} />
            ))}
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-10 px-4">
            请佩戴偏振眼镜，双眼与屏幕中心保持0.8m（80cm）距离，移动鼠标至您认为的圆圈正中心位置，并点击鼠标左键（或空格键）确定。
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStart();
            }}
            className="px-10 py-2.5 bg-[#F5A623] text-white font-medium rounded-lg hover:bg-[#E09516] transition-colors shadow-md"
          >
            开始检查
          </button>
        </div>
      )}

      {stage === 'cross' && (
        <>
          <h2 className="text-lg font-bold text-white mb-8">请将十字移动到圆圈中心</h2>

          <div className="relative w-[500px] h-[500px]">
            <svg
              className="absolute w-full h-full"
              viewBox="0 0 500 500"
            >
              <g transform="translate(250, 250)">
                <circle r="45" fill="none" stroke="#333" strokeWidth="3" />
                <circle r="40" fill="none" stroke="#333" strokeWidth="2" />
              </g>
            </svg>

            <div className="absolute bottom-0 left-0 right-0 text-center text-white/70 text-sm">
              已完成: {crossAttempts} / 2
            </div>
          </div>
        </>
      )}

      {stage === 'snowflake' && (
        <>
          <h2 className="text-lg font-bold text-white mb-8">请将雪花移动到圆饼中心</h2>

          <div className="relative w-[500px] h-[500px]">
            {/* CSS 3D 旋转圆饼 */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ perspective: '800px' }}
            >
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${rotationAngle}deg)`,
                }}
              >
                {/* 正面 */}
                <div
                  style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f0f0f0, #d8d8d8, #bbb)',
                    border: '2px solid #666',
                    backfaceVisibility: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: 'translateZ(8px)',
                  }}
                >
                  <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    border: '1px solid rgba(170,170,170,0.4)',
                  }} />
                </div>
                {/* 背面 */}
                <div
                  style={{
                    position: 'absolute',
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f0f0f0, #d8d8d8, #bbb)',
                    border: '2px solid #666',
                    backfaceVisibility: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: 'rotateY(180deg) translateZ(8px)',
                  }}
                >
                  <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    border: '1px solid rgba(170,170,170,0.4)',
                  }} />
                </div>
                {/* 边缘条带 */}
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      width: '2px',
                      height: '90px',
                      left: '44px',
                      top: '0',
                      background: 'linear-gradient(to bottom, #aaa, #888)',
                      transform: `rotateY(${i * 10}deg) translateZ(0px)`,
                      transformOrigin: 'center center',
                      backfaceVisibility: 'visible',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 中心标记点 */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 opacity-60" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 text-center text-white/70 text-sm">
              已完成: {snowflakeAttempts} / 2
            </div>
          </div>
        </>
      )}

      {stage === 'complete' && (
        <div className="bg-white rounded-2xl shadow-xl p-10 w-[520px] text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">周边抑制和去抑制对比度值检查</h2>
          <div className="text-sm text-gray-500 mb-2">
            <span className="text-[#1DA1A4] font-bold">2</span>
            <span> / 5</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 mb-8">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-1 rounded-full w-5 ${i < 2 ? 'bg-[#1DA1A4]' : 'bg-gray-200'}`} />
            ))}
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-10 px-4">
            请佩戴偏振眼镜，观察屏幕周边区域的对比度变化，通过按键调整直至两侧视觉感知一致。
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNextExam();
            }}
            className="px-10 py-2.5 bg-[#F5A623] text-white font-medium rounded-lg hover:bg-[#E09516] transition-colors shadow-md"
          >
            开始检查
          </button>
        </div>
      )}
    </div>
  );
}
