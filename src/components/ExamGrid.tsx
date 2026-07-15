import { useStore } from '@/store/useStore';
import CategoryTabs from './CategoryTabs';
import ExamCard from './ExamCard';
import LogoIcon from './LogoIcon';

const quickExamIds = ['e1', 'e4', 'e5', 'e8', 'e12'];

export default function ExamGrid() {
  const { examItems, activeCategory, checkMode } = useStore();

  const filteredExams = examItems.filter((exam) => {
    const matchCategory = exam.category === activeCategory;
    if (checkMode === 'quick') {
      return matchCategory && quickExamIds.includes(exam.id);
    }
    return matchCategory;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Title Area */}
      <div className="px-6 pt-5 pb-2 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <LogoIcon className="w-10 h-10" />
            <div className="flex flex-col leading-none">
              <span className="text-[#1DA1A4] font-bold text-sm">奥视视觉</span>
              <span className="text-[#1DA1A4]/70 text-[10px]">Aovis Vision</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900">演示脑视知觉检查</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        <CategoryTabs />
        <div className="grid grid-cols-4 gap-4">
          {filteredExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>
      </div>
    </div>
  );
}
