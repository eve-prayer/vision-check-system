import { useStore } from '@/store/useStore';
import type { User } from '@/types';

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const { selectedUser, selectUser } = useStore();
  const isSelected = selectedUser?.id === user.id;

  return (
    <div
      onClick={() => selectUser(isSelected ? null : user)}
      className={`p-3 rounded-lg cursor-pointer transition-all border ${
        isSelected
          ? 'bg-[#E6F7F7] border-[#1DA1A4]'
          : 'bg-white border-transparent hover:bg-gray-50'
      }`}
    >
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-gray-900 text-sm truncate">{user.name}</h4>
      </div>
      <div className="flex items-center gap-2 mt-1.5">
        <span
          className={`text-xs px-1.5 py-0.5 rounded ${
            user.gender === '男'
              ? 'bg-blue-50 text-blue-600'
              : 'bg-pink-50 text-pink-600'
          }`}
        >
          {user.gender}
        </span>
        {user.age && (
          <span className="text-xs text-gray-500">{user.age}岁</span>
        )}
        <span className="text-xs text-gray-400">{user.phone}</span>
      </div>
    </div>
  );
}
