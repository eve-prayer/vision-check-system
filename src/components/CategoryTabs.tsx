import { useStore } from '@/store/useStore';

const categories = ['常规检查', '斜视', '弱视', '常规', '测试'];

export default function CategoryTabs() {
  const { activeCategory, setActiveCategory } = useStore();

  return (
    <div className="flex items-center gap-2 mb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
            activeCategory === cat
              ? 'bg-[#1DA1A4] text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-[#1DA1A4] hover:text-[#1DA1A4]'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
