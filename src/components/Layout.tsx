import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Menu, Home, Target, Folder, LogOut, ChevronLeft, ChevronRight, User as UserIcon, Users } from 'lucide-react';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ user, onLogout, currentView, setCurrentView, children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: '홈 (대시보드)', icon: <Home size={20} /> },
    { id: 'goals', label: '목표 설정', icon: <Target size={20} /> },
    { id: 'records', label: '개인 기록', icon: <Folder size={20} /> },
  ];

  // Role based menu items
  if (user.role === UserRole.DEPT_HEAD || user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN) {
    menuItems.push({ id: 'dept-manage', label: '부서원 관리', icon: <Users size={20} /> });
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
           {isSidebarOpen ? (
             <span className="text-xl font-extrabold text-brand-600 tracking-tighter">Step-Up</span>
           ) : (
             <span className="text-xl font-extrabold text-brand-600">S</span>
           )}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center w-full p-3 rounded-xl transition-colors ${
                currentView === item.id 
                  ? 'bg-brand-50 text-brand-700' 
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <span className={currentView === item.id ? 'text-brand-600' : 'text-gray-400'}>{item.icon}</span>
              {isSidebarOpen && <span className="ml-3 font-medium text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="flex items-center justify-center w-full p-2 text-gray-400 hover:bg-gray-100 rounded-lg"
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h2 className="font-bold text-gray-700">
            {menuItems.find(m => m.id === currentView)?.label || 'Step-Up'}
          </h2>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-gray-800">{user.name} {user.position}</p>
              <p className="text-xs text-gray-500">{user.department}</p>
            </div>
            <div className="h-10 w-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 border border-brand-200">
              <UserIcon size={20} />
            </div>
            <button 
              onClick={onLogout}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              title="로그아웃"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {children}
        </main>
      </div>
    </div>
  );
};