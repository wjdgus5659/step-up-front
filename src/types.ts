export enum UserRole {
  USER = 'USER',
  DEPT_HEAD = 'DEPT_HEAD',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum GoalFrequency {
  DAILY = '매일',
  WEEKLY = '매주',
  MONTHLY = '매월',
  ONCE = '1회성'
}

export enum SharingScope {
  PRIVATE = '비공개',
  DEPT = '부서공개',
  PUBLIC = '전체공개'
}

export enum GoalStatus {
  ACTIVE = '진행중',
  COMPLETED = '완료',
  DROPPED = '포기'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  position: string;
  avatarUrl: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  category: string;
  targetValue: number;
  currentValue: number;
  unit: string; // e.g., '시간', '회', '페이지'
  frequency: GoalFrequency;
  sharing: SharingScope;
  status: GoalStatus;
  startDate: string;
  endDate?: string;
}

// Mock Data Types
export interface StatMetric {
  name: string;
  value: number;
  total: number;
}