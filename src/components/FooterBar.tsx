import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { FileText } from 'lucide-react';

const quickExamIds = ['e1', 'e4', 'e5', 'e8', 'e12'];

export default function FooterBar() {
  const navigate = useNavigate();
  const { selectedExams, examItems, checkMode, setExamQueue } = useStore();

  const isQuickMode = checkMode === 'quick';
  const effectiveExams = isQuickMode ? quickExamIds : selectedExams;

  const totalDuration = effectiveExams.reduce((sum, examId) => {
    const exam = examItems.find((e) => e.id === examId);
    return sum + (exam?.duration || 0);
  }, 0);

  const minDuration = Math.max(totalDuration - 2, 1);
  const maxDuration = totalDuration + 2;

  const pendingCount = 85;

  const handleStart = () => {
    if (effectiveExams.length > 0) {
      setExamQueue(effectiveExams);
      navigate('/exam');
    }
  };

  return (
    <div className="h-16 bg-white border-t border-gray-200 flex items-center justify-between px-6 shrink-0">
      {/* Left: Pending results */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <FileText className="w-5 h-5 text-gray-500" />
          <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
            {pendingCount}
          </span>
        </div>
        <span className="text-red-500 text-sm">您有未提交的检查结果</span>
      </div>

      {/* Center: Estimated time */}
      <div className="text-gray-500 text-sm">
        {effectiveExams.length > 0 ? (
          <span>
            预计本次检查需要{minDuration}-{maxDuration}分钟
          </span>
        ) : (
          <span>请选择检查项目</span>
        )}
      </div>

      {/* Right: Start button */}
      <button
        onClick={handleStart}
        disabled={effectiveExams.length === 0}
        className={`px-8 py-2.5 rounded-lg text-white font-medium text-base transition-all cursor-pointer ${
          effectiveExams.length > 0
            ? 'bg-[#1DA1A4] hover:bg-[#178e91] shadow-md'
            : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        开始检查
      </button>
    </div>
  );
}
