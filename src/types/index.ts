export interface User {
  id: string;
  name: string;
  gender: '男' | '女';
  age?: number;
  phone: string;
  symptom?: string;
}

export interface ExamItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  duration: number;
}

export type CheckMode = 'quick' | 'precise';
export type ActiveTab = 'vision' | 'cognitive';

export interface ContrastTopographyResult {
  angle: number;
  label: string;
  leftOpacity: number;
  rightOpacity: number;
  isBalanced: boolean;
}
