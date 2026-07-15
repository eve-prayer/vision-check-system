import { useEffect, useState, useRef, useCallback } from 'react';
import { useStore } from '@/store/useStore';

interface ContrastTopographyExamProps {
  onComplete: () => void;
}

type Phase = 'intro' | 'adjust' | 'countdown' | 'fixation' | 'flash' | 'feedback' | 'blank' | 'report';

interface PositionResult {
  angle: number; // 角度
  distance: number; // 距离中心的百分比
  leftOpacity: number;
  rightOpacity: number;
  pbiv: number; // P-BIV指数
  isBalanced: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// 8个周边点位配置 (角度, 距离百分比)
const POSITIONS = [
  { angle: 0, label: '正上方' },       // 0°
  { angle: 45, label: '右上' },        // 45°
  { angle: 90, label: '正右方' },      // 90°
  { angle: 135, label: '右下' },       // 135°
  { angle: 180, label: '正下方' },     // 180°
  { angle: 225, label: '左下' },       // 225°
  { angle: 270, label: '正左方' },     // 270°
  { angle: 315, label: '左上' },       // 315°
];

export default function ContrastTopographyExam({ onComplete }: ContrastTopographyExamProps) {
  const { setContrastTopographyResults } = useStore();
  const [phase, setPhase] = useState<Phase>('intro');

  // === 阶段1: 对比度调整 ===
  const [baseOpacity, setBaseOpacity] = useState(50); // 基础不透明度50%
  const [leftContrast, setLeftContrast] = useState(50); // 左眼对比度值
  const [rightContrast, setRightContrast] = useState(50); // 右眼对比度值

  // === 阶段2: 闪烁检测 ===
  const [fixationChar, setFixationChar] = useState('5');
  const [flashPosition, setFlashPosition] = useState(0); // 当前闪烁点位
  const [flashVisible, setFlashVisible] = useState(false);
  const [currentPositionResults, setCurrentPositionResults] = useState<PositionResult[]>([]);
  const [currentPositionIndex, setCurrentPositionIndex] = useState(0);
  const [shuffleOrder, setShuffleOrder] = useState<number[]>([]);
  const [feedbackHistory, setFeedbackHistory] = useState<string[]>([]); // 当前点位的反馈历史

  // === 倒计时 ===
  const [countdown, setCountdown] = useState(3);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainCanvasRef = useRef<HTMLCanvasElement>(null);
  const fixationTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // =====================
  // 工具函数：绘制相位图
  // =====================

  // 绘制左眼相位图（上黑下灰，带高斯模糊边缘）
  const drawPhaseA = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, opacity: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 10;

    // 创建径向渐变模拟高斯模糊边缘
    const gradient = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius);
    gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${opacity * 0.5})`);
    gradient.addColorStop(1, `rgba(0, 0, 0, 0)`);

    // 上半部分 - 黑色
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // 上半部分黑色（带渐变）
    const topGrad = ctx.createLinearGradient(cx, cy - radius, cx, cy);
    topGrad.addColorStop(0, `rgba(20, 20, 20, ${opacity})`);
    topGrad.addColorStop(0.85, `rgba(20, 20, 20, ${opacity})`);
    topGrad.addColorStop(1, `rgba(20, 20, 20, ${opacity * 0.3})`);
    ctx.fillStyle = topGrad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius);

    // 下半部分灰色（带渐变）
    const bottomGrad = ctx.createLinearGradient(cx, cy, cx, cy + radius);
    bottomGrad.addColorStop(0, `rgba(20, 20, 20, ${opacity * 0.3})`);
    bottomGrad.addColorStop(0.15, `rgba(160, 160, 160, ${opacity * 0.7})`);
    bottomGrad.addColorStop(1, `rgba(180, 180, 180, ${opacity * 0.7})`);
    ctx.fillStyle = bottomGrad;
    ctx.fillRect(cx - radius, cy, radius * 2, radius);

    ctx.restore();

    // 边缘高斯模糊
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.lineWidth = 40;
    ctx.strokeStyle = gradient;
    ctx.stroke();
    ctx.restore();
  }, []);

  // 绘制右眼相位图（上灰下黑，带高斯模糊边缘）
  const drawPhaseB = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, opacity: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 10;

    // 创建径向渐变模拟高斯模糊边缘
    const gradient = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius);
    gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${opacity * 0.5})`);
    gradient.addColorStop(1, `rgba(0, 0, 0, 0)`);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // 上半部分灰色（带渐变）
    const topGrad = ctx.createLinearGradient(cx, cy - radius, cx, cy);
    topGrad.addColorStop(0, `rgba(180, 180, 180, ${opacity * 0.7})`);
    topGrad.addColorStop(0.85, `rgba(180, 180, 180, ${opacity * 0.7})`);
    topGrad.addColorStop(1, `rgba(180, 180, 180, ${opacity * 0.3})`);
    ctx.fillStyle = topGrad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius);

    // 下半部分黑色（带渐变）
    const bottomGrad = ctx.createLinearGradient(cx, cy, cx, cy + radius);
    bottomGrad.addColorStop(0, `rgba(180, 180, 180, ${opacity * 0.3})`);
    bottomGrad.addColorStop(0.15, `rgba(20, 20, 20, ${opacity})`);
    bottomGrad.addColorStop(1, `rgba(20, 20, 20, ${opacity})`);
    ctx.fillStyle = bottomGrad;
    ctx.fillRect(cx - radius, cy, radius * 2, radius);

    ctx.restore();

    // 边缘高斯模糊
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.lineWidth = 40;
    ctx.strokeStyle = gradient;
    ctx.stroke();
    ctx.restore();
  }, []);

  // 绘制中心锚点
  const drawFixation = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, char: string) => {
    const cx = w / 2;
    const cy = h / 2;

    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(char, cx, cy + 3);
  }, []);

  // 绘制闪烁视标
  const drawFlashStimulus = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, positionIndex: number, leftOp: number, rightOp: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const angle = (POSITIONS[positionIndex].angle * Math.PI) / 180;
    const distance = 285;
    const px = cx + Math.cos(angle) * distance;
    const py = cy + Math.sin(angle) * distance;

    const size = 57;

    // 左眼视标
    ctx.save();
    ctx.translate(px, py);
    drawPhaseA(ctx, size, size, leftOp / 100);
    ctx.restore();

    // 右眼视标
    ctx.save();
    ctx.translate(px, py);
    drawPhaseB(ctx, size, size, rightOp / 100);
    ctx.restore();
  }, [drawPhaseA, drawPhaseB]);

  // =====================
  // 阶段1: 调整对比度
  // =====================
  useEffect(() => {
    if (phase === 'adjust') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // 灰色背景
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);

      // 绘制叠加的相位图（使用leftContrast和rightContrast控制不透明度）
      drawPhaseA(ctx, w, h, leftContrast / 100);
      drawPhaseB(ctx, w, h, rightContrast / 100);
    }
  }, [phase, leftContrast, rightContrast, drawPhaseA, drawPhaseB]);

  // =====================
  // 阶段2: Fixation + 闪烁
  // =====================
  useEffect(() => {
    if (phase === 'fixation') {
      let charChangeCount = 0;
      
      fixationTimerRef.current = setInterval(() => {
        const randomChar = CHARS[Math.floor(Math.random() * CHARS.length)];
        setFixationChar(randomChar);
        
        charChangeCount++;
        if (charChangeCount >= 3) {
          charChangeCount = 0;
          setCurrentPositionIndex((prev) => (prev + 1) % 8);
        }
      }, 600);

      flashTimerRef.current = setTimeout(() => {
        setPhase('flash');
      }, 4500);

      return () => {
        if (fixationTimerRef.current) clearInterval(fixationTimerRef.current);
        if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      };
    }
  }, [phase]);

  // =====================
  // 闪烁阶段
  // =====================
  useEffect(() => {
    if (phase === 'flash') {
      // 随机持续时间 250-450ms
      const duration = 250 + Math.random() * 200;
      flashTimerRef.current = setTimeout(() => {
        setFlashVisible(false);
        setPhase('feedback');
      }, duration);

      return () => {
        if (flashTimerRef.current) {
          clearTimeout(flashTimerRef.current);
        }
      };
    }
  }, [phase]);

  // =====================
  // 空白阶段（1s）
  // =====================
  useEffect(() => {
    if (phase === 'blank') {
      const canvas = mainCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // 灰色背景 + 中心锚点
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);
      drawFixation(ctx, w, h, fixationChar);

      // 1秒后进入反馈阶段
      const timer = setTimeout(() => {
        setPhase('feedback');
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [phase, fixationChar, drawFixation]);

  // =====================
  // 倒计时阶段
  // =====================
  useEffect(() => {
    if (phase === 'countdown') {
      if (countdown > 0) {
        const timer = setTimeout(() => {
          setCountdown((prev) => prev - 1);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        // 生成随机点位顺序
        const shuffled = [...Array(8).keys()].sort(() => Math.random() - 0.5);
        setShuffleOrder(shuffled);
        setCurrentPositionIndex(0);
        setFeedbackHistory([]);
        setPhase('fixation');
      }
    }
  }, [phase, countdown]);

  // =====================
  // 反馈处理
  // =====================
  const handleFeedback = (type: 'up' | 'down' | 'center') => {
    const posIdx = shuffleOrder[currentPositionIndex];
    const newHistory = [...feedbackHistory, type];
    setFeedbackHistory(newHistory);

    let newLeft = leftContrast;
    let newRight = rightContrast;

    if (type === 'up') {
      // 白杠偏上 → 降低左眼对比度5%
      newLeft = Math.max(5, leftContrast - 5);
      setLeftContrast(newLeft);
    } else if (type === 'down') {
      // 白杠偏下 → 降低右眼对比度5%
      newRight = Math.max(5, rightContrast - 5);
      setRightContrast(newRight);
    }

    // 检查终止条件
    const recentHistory = newHistory.slice(-3); // 最近3次反馈

    // 条件1: 连续2次居中
    if (recentHistory.length >= 2 && recentHistory.slice(-2).every(h => h === 'center')) {
      // 记录结果
      recordResult(posIdx, newLeft, newRight);
      return;
    }

    // 条件2: 微小跨度内上下反馈反转
    if (recentHistory.length >= 3) {
      const hasUp = recentHistory.includes('up');
      const hasDown = recentHistory.includes('down');
      if (hasUp && hasDown) {
        recordResult(posIdx, newLeft, newRight);
        return;
      }
    }

    // 条件3: 同一个点位反馈次数超过5次，强制结束
    if (newHistory.length >= 5) {
      recordResult(posIdx, newLeft, newRight);
      return;
    }

    // 继续下一个闪烁
    setPhase('fixation');
  };

  const recordResult = (posIdx: number, leftOp: number, rightOp: number) => {
    const pos = POSITIONS[posIdx];
    const pbiv = Math.abs(leftOp - rightOp); // P-BIV指数
    const result: PositionResult = {
      angle: pos.angle,
      distance: 35, // 固定距离百分比
      leftOpacity: leftOp,
      rightOpacity: rightOp,
      pbiv,
      isBalanced: pbiv < 10,
    };

    const newResults = [...currentPositionResults, result];
    setCurrentPositionResults(newResults);

    // 检查是否所有点位都检测完毕
    if (newResults.length >= 8) {
      // 保存结果到store
      const storeResults = newResults.map(r => ({
        angle: r.angle,
        label: POSITIONS.find(p => p.angle === r.angle)?.label || '',
        leftOpacity: r.leftOpacity,
        rightOpacity: r.rightOpacity,
        isBalanced: r.isBalanced,
      }));
      setContrastTopographyResults(storeResults);
      setPhase('report');
    } else {
      // 下一个点位
      setCurrentPositionIndex((prev) => prev + 1);
      setFeedbackHistory([]);
      setPhase('fixation');
    }
  };

  // =====================
  // 绘制雷达图
  // =====================
  useEffect(() => {
    if (phase === 'report') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const maxRadius = Math.min(w, h) / 2 - 60;

      // 白色背景
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // 标题
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#333';
      ctx.fillText('对比度地形图 - 极坐标平衡图', cx, 40);

      // 绘制同心圆网格
      const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
      ctx.strokeStyle = '#e0e0e0';
      ctx.lineWidth = 1;
      levels.forEach(level => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxRadius * level, 0, Math.PI * 2);
        ctx.stroke();
      });

      // 绘制8条轴线
      for (let i = 0; i < 8; i++) {
        const angle = (i * 45 * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * maxRadius, cy + Math.sin(angle) * maxRadius);
        ctx.strokeStyle = '#e0e0e0';
        ctx.stroke();

        // 标签
        const labelX = cx + Math.cos(angle) * (maxRadius + 30);
        const labelY = cy + Math.sin(angle) * (maxRadius + 30);
        ctx.font = '14px Arial';
        ctx.fillStyle = '#666';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(POSITIONS[i].label, labelX, labelY);
      }

      // 绘制数据区域
      if (currentPositionResults.length > 0) {
        ctx.beginPath();
        currentPositionResults.forEach((result, idx) => {
          const angle = (result.angle * Math.PI) / 180;
          // P-BIV指数归一化 (0-100)
          const normalized = Math.min(result.pbiv / 50, 1);
          const r = maxRadius * normalized;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;

          if (idx === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });
        ctx.closePath();

        // 填充颜色根据平均P-BIV
        const avgPbiv = currentPositionResults.reduce((sum, r) => sum + r.pbiv, 0) / currentPositionResults.length;
        if (avgPbiv < 10) {
          ctx.fillStyle = 'rgba(76, 175, 80, 0.3)'; // 绿色
        } else if (avgPbiv < 25) {
          ctx.fillStyle = 'rgba(255, 193, 7, 0.3)'; // 黄色
        } else {
          ctx.fillStyle = 'rgba(244, 67, 54, 0.3)'; // 红色
        }
        ctx.fill();

        // 边框线
        ctx.strokeStyle = avgPbiv < 10 ? '#4CAF50' : avgPbiv < 25 ? '#FFC107' : '#F44336';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 绘制数据点
        currentPositionResults.forEach((result) => {
          const angle = (result.angle * Math.PI) / 180;
          const normalized = Math.min(result.pbiv / 50, 1);
          const r = maxRadius * normalized;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;

          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fillStyle = result.pbiv < 10 ? '#4CAF50' : result.pbiv < 25 ? '#FFC107' : '#F44336';
          ctx.fill();
        });
      }

      // 中心点
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#333';
      ctx.fill();
      ctx.font = '12px Arial';
      ctx.fillStyle = '#999';
      ctx.fillText('100%平衡', cx, cy + 20);
    }
  }, [phase, currentPositionResults]);

  // =====================
  // 调整阶段按钮处理
  // =====================
  const handleMinus = () => {
    setLeftContrast((prev) => Math.max(5, prev - 1));
    setRightContrast((prev) => Math.min(95, prev + 1));
  };

  const handlePlus = () => {
    setLeftContrast((prev) => Math.min(95, prev + 1));
    setRightContrast((prev) => Math.max(5, prev - 1));
  };

  const handleConfirm = () => {
    setPhase('countdown');
    setCountdown(3);
  };

  // =====================
  // 渲染
  // =====================

  // 介绍页面
  if (phase === 'intro') {
    return (
      <div className="h-screen flex items-center justify-center relative" style={{ backgroundColor: '#808080' }}>
        <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
          </svg>
          全屏
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-10 w-[600px] text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">对比度地形图检查</h2>

          <div className="text-sm text-gray-500 mb-4">
            <span className="text-[#1DA1A4] font-bold">1</span>
            <span> / 16</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-8">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all ${i === 0 ? 'w-5 bg-[#1DA1A4]' : 'w-5 bg-gray-200'}`} />
            ))}
          </div>

          <p className="text-sm text-gray-500 leading-relaxed mb-10 px-4">
            请佩戴偏振眼镜，双眼与屏幕中心保持0.8m（80cm）距离，双眼始终注视屏幕中心，<br/>
            余光观察周边对比度变化图片。请在稍后调整并确认对比度平衡值。
          </p>

          <button
            onClick={() => setPhase('adjust')}
            className="px-10 py-2.5 bg-[#F5A623] text-white font-medium hover:bg-[#E09516] transition-colors shadow-md cursor-pointer"
          >
            开始检查
          </button>
        </div>
      </div>
    );
  }

  // 调整阶段
  if (phase === 'adjust') {
    return (
      <div className="h-screen flex flex-col items-center justify-center relative" style={{ backgroundColor: '#808080' }}>
        <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
          </svg>
          全屏
        </button>

        <div className="text-white text-xl font-bold mb-4">对比度平衡调整</div>
        <div className="text-white/70 text-sm mb-6">调整左右眼相位图叠加对比度，直至中央水平白杠最清晰居中</div>

        <canvas
          ref={canvasRef}
          width={57}
          height={57}
          className="shadow-2xl mb-6"
        />

        <div className="flex items-center gap-8 mb-6">
          <div className="text-white text-center">
            <div className="text-sm mb-2">左眼相位图</div>
            <div className="text-2xl font-bold">{leftContrast}%</div>
          </div>
          <div className="text-white text-center">
            <div className="text-sm mb-2">右眼相位图</div>
            <div className="text-2xl font-bold">{rightContrast}%</div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={handleMinus}
            className="w-14 h-14 bg-gray-700 text-white rounded-full text-2xl font-bold hover:bg-gray-600 transition-colors cursor-pointer flex items-center justify-center"
          >
            -
          </button>
          <div className="text-white text-sm w-48 text-center">
            - 降低上方黑色不透明度<br/>
            + 增加上方黑色不透明度
          </div>
          <button
            onClick={handlePlus}
            className="w-14 h-14 bg-gray-700 text-white rounded-full text-2xl font-bold hover:bg-gray-600 transition-colors cursor-pointer flex items-center justify-center"
          >
            +
          </button>
        </div>

        <button
          onClick={handleConfirm}
          className="px-10 py-2.5 bg-[#1DA1A4] text-white font-medium hover:bg-[#178e91] transition-colors shadow-md cursor-pointer"
        >
          确定并进入检测
        </button>
      </div>
    );
  }

  // 倒计时阶段
  if (phase === 'countdown') {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#808080' }}>
        <div className="text-center">
          <div className="text-white text-2xl mb-8">准备开始检测...</div>
          <div className="text-[120px] font-bold text-white">{countdown}</div>
          <div className="text-white/70 mt-4">请注视屏幕中心</div>
        </div>
      </div>
    );
  }

  // Fixation + Flash + Blank + Feedback 阶段
  if (['fixation', 'flash', 'blank', 'feedback'].includes(phase)) {
    const posIdx = shuffleOrder[currentPositionIndex];
    const pos = posIdx !== undefined ? POSITIONS[posIdx] : null;
    const flashStyle = pos ? {
      left: '50%',
      top: '50%',
      transform: `translate(calc(-50% + ${Math.cos((pos.angle * Math.PI) / 180) * 285}px), calc(-50% + ${Math.sin((pos.angle * Math.PI) / 180) * 285}px))`,
    } : {};

    return (
      <div className="h-screen flex flex-col items-center justify-center relative" style={{ backgroundColor: '#808080' }}>
        <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
          </svg>
          全屏
        </button>

        {/* 中心锚点 */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="font-bold text-[48px] text-white tracking-wider">{fixationChar}</span>
        </div>

        {/* 闪烁视标 */}
        {phase === 'flash' && (
          <div className="absolute" style={flashStyle}>
            <div className="relative w-[57px] h-[57px]">
              {/* 左眼相位图（上黑下灰） */}
              <svg width="57" height="57" viewBox="0 0 57 57" className="absolute inset-0">
                <defs>
                  <radialGradient id={`phaseA-${currentPositionIndex}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                    <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </radialGradient>
                  <linearGradient id={`phaseA-top-${currentPositionIndex}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                    <stop offset="85%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                    <stop offset="100%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                  </linearGradient>
                  <linearGradient id={`phaseA-bottom-${currentPositionIndex}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                    <stop offset="15%" stopColor={`rgba(160,160,160,${(leftContrast * 0.7) / 100})`} />
                    <stop offset="100%" stopColor={`rgba(180,180,180,${(leftContrast * 0.7) / 100})`} />
                  </linearGradient>
                </defs>
                <circle cx="28.5" cy="28.5" r="23" fill={`url(#phaseA-top-${currentPositionIndex})`} clipPath="url(#clipA)" />
                <rect x="5.5" y="28.5" width="46" height="23" fill={`url(#phaseA-bottom-${currentPositionIndex})`} clipPath="url(#clipA)" />
                <circle cx="28.5" cy="28.5" r="23" fill={`url(#phaseA-${currentPositionIndex})`} opacity="0.5" />
                <defs>
                  <clipPath id="clipA">
                    <circle cx="28.5" cy="28.5" r="23" />
                  </clipPath>
                </defs>
              </svg>

              {/* 右眼相位图（上灰下黑） */}
              <svg width="57" height="57" viewBox="0 0 57 57" className="absolute inset-0">
                <defs>
                  <radialGradient id={`phaseB-${currentPositionIndex}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                    <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </radialGradient>
                  <linearGradient id={`phaseB-top-${currentPositionIndex}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                    <stop offset="85%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                    <stop offset="100%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                  </linearGradient>
                  <linearGradient id={`phaseB-bottom-${currentPositionIndex}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                    <stop offset="15%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                    <stop offset="100%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                  </linearGradient>
                </defs>
                <circle cx="28.5" cy="28.5" r="23" fill={`url(#phaseB-top-${currentPositionIndex})`} clipPath="url(#clipB)" />
                <rect x="5.5" y="28.5" width="46" height="23" fill={`url(#phaseB-bottom-${currentPositionIndex})`} clipPath="url(#clipB)" />
                <circle cx="28.5" cy="28.5" r="23" fill={`url(#phaseB-${currentPositionIndex})`} opacity="0.5" />
                <defs>
                  <clipPath id="clipB">
                    <circle cx="28.5" cy="28.5" r="23" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        )}

        {phase === 'feedback' && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 p-6">
            <p className="text-white text-center mb-4 font-medium">请判断刚才闪烁视标中白杠的位置</p>
            
            {/* 三个相位图选项 */}
            <div className="flex items-center gap-6 mb-6 justify-center">
              <div className="text-center">
                <div className="relative w-[57px] h-[57px] mx-auto mb-2">
                  <svg width="57" height="57" viewBox="0 0 57 57">
                    <defs>
                      <radialGradient id="fb-phaseA" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                        <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                      </radialGradient>
                      <linearGradient id="fb-phaseA-top" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                        <stop offset="85%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                        <stop offset="100%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                      </linearGradient>
                      <linearGradient id="fb-phaseA-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                        <stop offset="15%" stopColor={`rgba(160,160,160,${(leftContrast * 0.7) / 100})`} />
                        <stop offset="100%" stopColor={`rgba(180,180,180,${(leftContrast * 0.7) / 100})`} />
                      </linearGradient>
                    </defs>
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-phaseA-top)" />
                    <rect x="5.5" y="28.5" width="46" height="23" fill="url(#fb-phaseA-bottom)" />
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-phaseA)" opacity="0.5" />
                  </svg>
                </div>
                <span className="text-white text-sm">左眼相位图</span>
              </div>
              
              <div className="text-center">
                <div className="relative w-[57px] h-[57px] mx-auto mb-2">
                  <svg width="57" height="57" viewBox="0 0 57 57">
                    <defs>
                      <radialGradient id="fb-phaseB" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                        <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                      </radialGradient>
                      <linearGradient id="fb-phaseB-top" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                        <stop offset="85%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                        <stop offset="100%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                      </linearGradient>
                      <linearGradient id="fb-phaseB-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                        <stop offset="15%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                        <stop offset="100%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                      </linearGradient>
                    </defs>
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-phaseB-top)" />
                    <rect x="5.5" y="28.5" width="46" height="23" fill="url(#fb-phaseB-bottom)" />
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-phaseB)" opacity="0.5" />
                  </svg>
                </div>
                <span className="text-white text-sm">右眼相位图</span>
              </div>
              
              <div className="text-center">
                <div className="relative w-[57px] h-[57px] mx-auto mb-2">
                  {/* 叠加相位图 */}
                  <svg width="57" height="57" viewBox="0 0 57 57" className="absolute inset-0">
                    <defs>
                      <radialGradient id="fb-mixA" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                        <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                      </radialGradient>
                      <linearGradient id="fb-mixA-top" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                        <stop offset="85%" stopColor={`rgba(20,20,20,${leftContrast / 100})`} />
                        <stop offset="100%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                      </linearGradient>
                      <linearGradient id="fb-mixA-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(20,20,20,${(leftContrast * 0.3) / 100})`} />
                        <stop offset="15%" stopColor={`rgba(160,160,160,${(leftContrast * 0.7) / 100})`} />
                        <stop offset="100%" stopColor={`rgba(180,180,180,${(leftContrast * 0.7) / 100})`} />
                      </linearGradient>
                    </defs>
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-mixA-top)" />
                    <rect x="5.5" y="28.5" width="46" height="23" fill="url(#fb-mixA-bottom)" />
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-mixA)" opacity="0.5" />
                  </svg>
                  <svg width="57" height="57" viewBox="0 0 57 57" className="absolute inset-0">
                    <defs>
                      <radialGradient id="fb-mixB" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                        <stop offset="60%" stopColor="rgba(0,0,0,0.5)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                      </radialGradient>
                      <linearGradient id="fb-mixB-top" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                        <stop offset="85%" stopColor={`rgba(180,180,180,${(rightContrast * 0.7) / 100})`} />
                        <stop offset="100%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                      </linearGradient>
                      <linearGradient id="fb-mixB-bottom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(180,180,180,${(rightContrast * 0.3) / 100})`} />
                        <stop offset="15%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                        <stop offset="100%" stopColor={`rgba(20,20,20,${rightContrast / 100})`} />
                      </linearGradient>
                    </defs>
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-mixB-top)" />
                    <rect x="5.5" y="28.5" width="46" height="23" fill="url(#fb-mixB-bottom)" />
                    <circle cx="28.5" cy="28.5" r="23" fill="url(#fb-mixB)" opacity="0.5" />
                  </svg>
                </div>
                <span className="text-white text-sm">叠加相位图</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => handleFeedback('up')}
                className="px-6 py-3 bg-gray-700 text-white hover:bg-gray-600 transition-colors cursor-pointer font-medium"
              >
                ↑ 偏上
              </button>
              <button
                onClick={() => handleFeedback('center')}
                className="px-6 py-3 bg-[#1DA1A4] text-white hover:bg-[#178e91] transition-colors cursor-pointer font-medium"
              >
                ● 居中
              </button>
              <button
                onClick={() => handleFeedback('down')}
                className="px-6 py-3 bg-gray-700 text-white hover:bg-gray-600 transition-colors cursor-pointer font-medium"
              >
                ↓ 偏下
              </button>
            </div>
            <p className="text-xs text-white/70 text-center mt-3">
              进度: {currentPositionResults.length + 1} / 8 点位
            </p>
          </div>
        )}
      </div>
    );
  }

  // 报告阶段
  if (phase === 'report') {
    const avgPbiv = currentPositionResults.length > 0
      ? currentPositionResults.reduce((sum, r) => sum + r.pbiv, 0) / currentPositionResults.length
      : 0;

    return (
      <div className="h-screen flex flex-col items-center justify-center relative" style={{ backgroundColor: '#f5f5f5' }}>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">对比度地形图检查报告</h2>

        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          className="shadow-xl mb-6"
        />

        <div className="bg-white rounded-xl p-6 shadow-md w-[600px]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">平均P-BIV指数:</span>
            <span className={`text-xl font-bold ${avgPbiv < 10 ? 'text-green-600' : avgPbiv < 25 ? 'text-yellow-600' : 'text-red-600'}`}>
              {avgPbiv.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">评估结果:</span>
            <span className={`font-medium ${avgPbiv < 10 ? 'text-green-600' : avgPbiv < 25 ? 'text-yellow-600' : 'text-red-600'}`}>
              {avgPbiv < 10 ? '周边平衡极佳' : avgPbiv < 25 ? '轻度失衡' : '严重抑制，近视进展高风险区'}
            </span>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-500 mb-2">各点位详细数据:</p>
            <div className="grid grid-cols-2 gap-2">
              {currentPositionResults.map((result, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{POSITIONS.find(p => p.angle === result.angle)?.label}</span>
                  <span className={result.pbiv < 10 ? 'text-green-600' : result.pbiv < 25 ? 'text-yellow-600' : 'text-red-600'}>
                    P-BIV: {result.pbiv}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={onComplete}
          className="mt-6 px-10 py-2.5 bg-[#1DA1A4] text-white font-medium hover:bg-[#178e91] transition-colors shadow-md cursor-pointer"
        >
          完成检查
        </button>
      </div>
    );
  }

  return null;
}