import { useStore } from '@/store/useStore';
import ModeToggle from './ModeToggle';
import LogoIcon from './LogoIcon';
import { Settings, Power, User } from 'lucide-react';
import type { ActiveTab } from '@/types';

export default function Header() {
  const { activeTab, setActiveTab } = useStore();

  const tabs: { key: ActiveTab; label: string }[] = [
    { key: 'vision', label: '视功能检查' },
    { key: 'cognitive', label: '视认知检查' },
  ];

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <LogoIcon className="w-8 h-8" />
        <div className="flex items-baseline gap-1">
          <span className="text-[#1DA1A4] font-bold text-lg">奥视视觉</span>
          <span className="text-gray-700 font-medium text-base">脑视知觉检查系统</span>
        </div>
      </div>

      {/* Center: Tabs */}
      <div className="flex items-center gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`relative pb-3 pt-3 text-base font-medium transition-colors cursor-pointer ${
              activeTab === tab.key ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1DA1A4] rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Right: Hospital info + Mode Toggle + Icons */}
      <div className="flex items-center gap-4">
        <ModeToggle />
        <div className="flex items-center gap-1.5 text-gray-600 text-sm">
          <User className="w-4 h-4" />
          <span>演示医院视训师</span>
        </div>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
          <Settings className="w-5 h-5 text-gray-500" />
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
          <Power className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </header>
  );
}
