import { create } from 'zustand';
import type { User, ExamItem, CheckMode, ActiveTab, ContrastTopographyResult } from '@/types';

interface AppState {
  activeTab: ActiveTab;
  checkMode: CheckMode;
  selectedUser: User | null;
  selectedExams: string[];
  users: User[];
  examItems: ExamItem[];
  activeCategory: string;
  searchName: string;
  searchPhone: string;
  examQueue: string[];
  currentExamIndex: number;
  contrastTopographyResults: ContrastTopographyResult[];
  setActiveTab: (tab: ActiveTab) => void;
  setCheckMode: (mode: CheckMode) => void;
  selectUser: (user: User | null) => void;
  toggleExam: (examId: string) => void;
  setActiveCategory: (category: string) => void;
  setSearchName: (name: string) => void;
  setSearchPhone: (phone: string) => void;
  selectDefaultQuickExams: () => void;
  setExamQueue: (queue: string[]) => void;
  setCurrentExamIndex: (index: number) => void;
  nextExam: () => void;
  setContrastTopographyResults: (results: ContrastTopographyResult[]) => void;
}

const mockUsers: User[] = [
  { id: '1', name: '讨论', gender: '男', phone: '137****8778' },
  { id: '2', name: '布麦力木·萨伍提', gender: '男', age: 12, phone: '176****3272' },
  { id: '3', name: 'Liying', gender: '男', phone: '152****8806' },
  { id: '4', name: '牛沐张棋', gender: '女', age: 9, phone: '188****9000' },
  { id: '5', name: '于舒茜', gender: '女', age: 7, phone: '137****8892' },
  { id: '6', name: 'qi qi', gender: '男', phone: '183****6655' },
  { id: '7', name: '冯宥铭', gender: '男', phone: '155****6654' },
  { id: '8', name: '李治国', gender: '男', phone: '133****1777' },
];

const mockExamItems: ExamItem[] = [
  { id: 'e1', name: '知觉眼位', category: '常规检查', icon: 'eye', duration: 2 },
  { id: 'e2', name: '注视不稳', category: '常规检查', icon: 'focus', duration: 2 },
  { id: 'e3', name: '扭曲图', category: '常规检查', icon: 'hexagon', duration: 3 },
  { id: 'e4', name: '周边抑制和去抑制对比度值', category: '常规检查', icon: 'layoutGrid', duration: 3 },
  { id: 'e5', name: '中心凹抑制', category: '常规检查', icon: 'square', duration: 2 },
  { id: 'e6', name: '信噪比抑制', category: '常规检查', icon: 'sparkles', duration: 2 },
  { id: 'e7', name: '水平对比度抑制', category: '常规检查', icon: 'alignJustify', duration: 2 },
  { id: 'e8', name: '精细立体视', category: '常规检查', icon: 'grid3x3', duration: 3 },
  { id: 'e9', name: '条栅立体视', category: '常规检查', icon: 'columns', duration: 2 },
  { id: 'e10', name: '动态立体视', category: '常规检查', icon: 'activity', duration: 3 },
  { id: 'e11', name: '大范围立体视', category: '常规检查', icon: 'maximize', duration: 3 },
  { id: 'e12', name: '融合检查', category: '常规检查', icon: 'merge', duration: 2 },
  { id: 'e13', name: '对比度地形图', category: '常规检查', icon: 'map', duration: 3 },
];

const quickExamIds = ['e1', 'e4', 'e5', 'e8', 'e12'];

export const useStore = create<AppState>((set, get) => ({
  activeTab: 'vision',
  checkMode: 'precise',
  selectedUser: null,
  selectedExams: [],
  users: mockUsers,
  examItems: mockExamItems,
  activeCategory: '常规检查',
  searchName: '',
  searchPhone: '',
  examQueue: [],
  currentExamIndex: 0,
  contrastTopographyResults: [],

  setActiveTab: (tab) => set({ activeTab: tab }),

  setCheckMode: (mode) => {
    set({ checkMode: mode });
    set({ selectedExams: [] });
  },

  selectUser: (user) => set({ selectedUser: user }),

  toggleExam: (examId) => {
    const { selectedExams, checkMode } = get();
    if (selectedExams.includes(examId)) {
      set({ selectedExams: selectedExams.filter((id) => id !== examId) });
    } else {
      set({ selectedExams: [...selectedExams, examId] });
    }
    if (checkMode === 'quick') {
      set({ checkMode: 'precise' });
    }
  },

  setActiveCategory: (category) => set({ activeCategory: category }),

  setSearchName: (name) => set({ searchName: name }),
  setSearchPhone: (phone) => set({ searchPhone: phone }),

  selectDefaultQuickExams: () => set({ selectedExams: quickExamIds }),

  setExamQueue: (queue) => set({ examQueue: queue, currentExamIndex: 0 }),

  setCurrentExamIndex: (index) => set({ currentExamIndex: index }),

  nextExam: () => {
    const { currentExamIndex, examQueue } = get();
    if (currentExamIndex < examQueue.length - 1) {
      set({ currentExamIndex: currentExamIndex + 1 });
    }
  },

  setContrastTopographyResults: (results) => set({ contrastTopographyResults: results }),
}));
