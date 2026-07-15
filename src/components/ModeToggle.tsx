import { useStore } from '@/store/useStore';
import type { CheckMode } from '@/types';

export default function ModeToggle() {
  const { checkMode, setCheckMode } = useStore();

  const handleToggle = (mode: CheckMode) => {
    if (mode !== checkMode) {
      setCheckMode(mode);
    }
  };

  return (
    <div className="flex items-center bg-gray-100 rounded-full p-1 gap-1">
      <button
        onClick={() => handleToggle('quick')}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
          checkMode === 'quick'
            ? 'bg-[#1DA1A4] text-white shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        快速检查
      </button>
      <button
        onClick={() => handleToggle('precise')}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
          checkMode === 'precise'
            ? 'bg-[#1DA1A4] text-white shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        精准检查
      </button>
    </div>
  );
}
