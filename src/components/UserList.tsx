import { useStore } from '@/store/useStore';
import UserCard from './UserCard';
import { Search, Plus, RefreshCw } from 'lucide-react';

export default function UserList() {
  const { users, searchName, searchPhone, setSearchName, setSearchPhone } = useStore();

  const filteredUsers = users.filter((user) => {
    const matchName = user.name.toLowerCase().includes(searchName.toLowerCase());
    const matchPhone = user.phone.includes(searchPhone);
    return matchName && matchPhone;
  });

  return (
    <div className="w-[280px] bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-base">用户列表</h3>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 bg-[#1DA1A4] text-white text-xs rounded-md hover:bg-[#178e91] transition-colors cursor-pointer">
              <Plus className="w-3.5 h-3.5" />
              新建用户
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-md transition-colors cursor-pointer">
              <RefreshCw className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="请输入姓名搜索"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-[#1DA1A4] focus:ring-1 focus:ring-[#1DA1A4] placeholder:text-gray-400"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="请输入手机号搜索"
              value={searchPhone}
              onChange={(e) => setSearchPhone(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-[#1DA1A4] focus:ring-1 focus:ring-[#1DA1A4] placeholder:text-gray-400"
            />
          </div>
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
        {filteredUsers.length === 0 && (
          <div className="text-center text-gray-400 text-sm py-8">未找到匹配用户</div>
        )}
      </div>
    </div>
  );
}
