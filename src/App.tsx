import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { GoalManager } from './components/GoalManager';
import { LoginScreen } from './components/LoginScreen';
import { User, UserRole, Goal, GoalFrequency, SharingScope, GoalStatus } from './types';

// --- MOCK DATA START ---
const MOCK_GOALS: Goal[] = [
  { id: '1', userId: '1', title: 'IT 기술 블로그 작성', category: '직무역량', targetValue: 1, currentValue: 1, unit: '회', frequency: GoalFrequency.WEEKLY, sharing: SharingScope.PUBLIC, status: GoalStatus.ACTIVE, startDate: '2023-10-01' },
  { id: '2', userId: '1', title: '영어 회화 30분', category: '어학', targetValue: 7, currentValue: 4, unit: '회', frequency: GoalFrequency.WEEKLY, sharing: SharingScope.DEPT, status: GoalStatus.ACTIVE, startDate: '2023-10-01' },
  { id: '3', userId: '1', title: 'SQL 자격증 취득', category: '자격증', targetValue: 100, currentValue: 45, unit: '%', frequency: GoalFrequency.MONTHLY, sharing: SharingScope.PRIVATE, status: GoalStatus.ACTIVE, startDate: '2023-09-15' },
];

const MOCK_USERS: User[] = [
  { id: '1', name: '김철수', email: 'kim@stepup.com', role: UserRole.USER, department: '개발팀', position: '사원', avatarUrl: '' },
  { id: '2', name: '이영희', email: 'lee@stepup.com', role: UserRole.DEPT_HEAD, department: '개발팀', position: '팀장', avatarUrl: '' },
  { id: '3', name: '박관리', email: 'park@stepup.com', role: UserRole.ADMIN, department: '인사팀', position: '매니저', avatarUrl: '' },
];
// --- MOCK DATA END ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);

  const handleLogin = (selectedUser: User) => {
    setUser(selectedUser);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} users={MOCK_USERS} />;
  }

  return (
    <Layout user={user} onLogout={handleLogout} currentView={currentView} setCurrentView={setCurrentView}>
      {currentView === 'dashboard' && <Dashboard user={user} goals={goals} />}
      {currentView === 'goals' && <GoalManager goals={goals} setGoals={setGoals} />}
      {currentView === 'records' && (
        <div className="flex items-center justify-center h-full text-gray-400">
          <div className="text-center">
             <p className="text-xl font-bold mb-2">개인 기록 페이지</p>
             <p>목표별 상세 기록 및 캘린더 뷰가 구현될 예정입니다.</p>
          </div>
        </div>
      )}
      {currentView === 'dept-manage' && (
         <div className="flex items-center justify-center h-full text-gray-400">
          <div className="text-center">
             <p className="text-xl font-bold mb-2">부서원 관리 페이지</p>
             <p>부서장 전용 기능: 부서원 현황 조회 및 승인</p>
          </div>
        </div>
      )}
    </Layout>
  );
}