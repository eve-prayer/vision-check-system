import { useStore } from '@/store/useStore';
import type { ExamItem } from '@/types';
import ExamIcon from './ExamIcon';
import { Check } from 'lucide-react';

interface ExamCardProps {
  exam: ExamItem;
}

export default function ExamCard({ exam }: ExamCardProps) {
  const { selectedExams, toggleExam, checkMode } = useStore();
  const isSelected = selectedExams.includes(exam.id);
  const isQuickMode = checkMode === 'quick';

  return (
    <div
      onClick={() => !isQuickMode && toggleExam(exam.id)}
      className={`relative bg-white rounded-xl border-2 p-6 flex flex-col items-center justify-center gap-4 transition-all min-h-[180px] group ${
        isQuickMode
          ? 'border-gray-100'
          : isSelected
          ? 'border-[#1DA1A4] shadow-md cursor-pointer'
          : 'border-gray-100 hover:border-[#1DA1A4]/50 hover:shadow-sm cursor-pointer'
      }`}
    >
      {!isQuickMode && isSelected && (
        <div className="absolute top-3 right-3 w-5 h-5 bg-[#1DA1A4] rounded-full flex items-center justify-center">
          <Check className="w-3.5 h-3.5 text-white" />
        </div>
      )}

      <div className="w-20 h-20 flex items-center justify-center">
        <ExamIcon
          type={exam.icon}
          className={`w-14 h-14 ${
            isQuickMode ? 'text-[#1DA1A4]/80' : isSelected ? 'text-[#1DA1A4]' : 'text-[#1DA1A4]/80'
          }`}
        />
      </div>

      <span
        className={`text-sm font-medium text-center leading-tight ${
          isQuickMode ? 'text-gray-700' : isSelected ? 'text-[#1DA1A4]' : 'text-gray-700'
        }`}
      >
        {exam.name}
      </span>
    </div>
  );
}
