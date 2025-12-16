import React, { useState, useEffect } from 'react';
import { User, Goal } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Settings, Sparkles, TrendingUp, Users, Target } from 'lucide-react';
import { getAICoaching } from '../services/geminiService';

interface DashboardProps {
  user: User;
  goals: Goal[];
}

// Mock chart data
const WEEKLY_DATA = [
  { name: '월', hours: 2 },
  { name: '화', hours: 3.5 },
  { name: '수', hours: 1.5 },
  { name: '목', hours: 4 },
  { name: '금', hours: 2.5 },
  { name: '토', hours: 5 },
  { name: '일', hours: 3 },
];

const MONTHLY_AVG_DATA = [
  { name: '1주', avg: 70 },
  { name: '2주', avg: 82 },
  { name: '3주', avg: 65 },
  { name: '4주', avg: 90 },
];

export const Dashboard: React.FC<DashboardProps> = ({ user, goals }) => {
  const [activeWidgets, setActiveWidgets] = useState({
    stats: true,
    goals: true,
    aiCoach: true,
    team: true
  });
  const [showWidgetModal, setShowWidgetModal] = useState(false);
  const [aiMessage, setAiMessage] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  const toggleWidget = (key: keyof typeof activeWidgets) => {
    setActiveWidgets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAICoach = async () => {
    setLoadingAi(true);
    const msg = await getAICoaching(goals);
    setAiMessage(msg);
    setLoadingAi(false);
  };

  const currentDate = new Date();
  const weekNumber = Math.ceil(currentDate.getDate() / 7);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full pb-20">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {currentDate.getMonth() + 1}월 {weekNumber}주차 대시보드
          </h1>
          <p className="text-gray-500">안녕하세요, {user.name}님! 오늘도 한 단계 성장해보세요.</p>
        </div>
        <button 
          onClick={() => setShowWidgetModal(!showWidgetModal)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          <Settings size={16} />
          위젯 설정
        </button>
      </div>

      {/* Widget Settings Modal (Simple Dropdown) */}
      {showWidgetModal && (
        <div className="absolute right-6 top-24 bg-white p-4 rounded-xl shadow-xl border border-gray-100 z-10 w-64 animate-fade-in">
          <h3 className="font-semibold mb-3 text-sm text-gray-700">보고 싶은 카드를 선택하세요</h3>
          <div className="space-y-2">
            {[
              { id: 'stats', label: '주간/월간 통계' },
              { id: 'goals', label: '내 목표 현황' },
              { id: 'aiCoach', label: 'AI 코칭' },
              { id: 'team', label: '부서 현황 (요약)' }
            ].map((widget) => (
              <label key={widget.id} className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-50 rounded">
                <input 
                  type="checkbox" 
                  checked={activeWidgets[widget.id as keyof typeof activeWidgets]}
                  onChange={() => toggleWidget(widget.id as keyof typeof activeWidgets)}
                  className="rounded text-brand-600 focus:ring-brand-500" 
                />
                <span className="text-sm">{widget.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* AI Coach Widget */}
        {activeWidgets.aiCoach && (
          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={100} />
             </div>
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="text-yellow-300" />
                  <h2 className="text-lg font-bold">AI 자기계발 코치</h2>
                </div>
                
                {aiMessage ? (
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                    <p className="whitespace-pre-wrap leading-relaxed">{aiMessage}</p>
                  </div>
                ) : (
                   <div className="flex flex-col items-start gap-4">
                      <p className="text-indigo-100">현재 등록된 {goals.length}개의 목표를 분석하여 맞춤형 피드백을 드립니다.</p>
                      <button 
                        onClick={handleAICoach}
                        disabled={loadingAi}
                        className="bg-white text-indigo-600 px-5 py-2 rounded-full font-bold shadow-md hover:bg-indigo-50 transition-all disabled:opacity-70 flex items-center gap-2"
                      >
                        {loadingAi ? '분석 중...' : '지금 피드백 받기'}
                      </button>
                   </div>
                )}
             </div>
          </div>
        )}

        {/* Stats Charts */}
        {activeWidgets.stats && (
          <>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 col-span-1 lg:col-span-2">
              <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-brand-500"/>
                주간 활동량 (시간)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WEEKLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                    <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="hours" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 col-span-1">
               <h3 className="font-bold text-gray-700 mb-4">월간 달성률 평균</h3>
               <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MONTHLY_AVG_DATA}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} />
                     <YAxis hide domain={[0, 100]} />
                     <Tooltip />
                     <Line type="monotone" dataKey="avg" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4, fill: '#8b5cf6'}} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-2 text-center">
                    <span className="text-3xl font-bold text-gray-800">76%</span>
                    <span className="text-sm text-green-500 ml-2">▲ 12% (전월 대비)</span>
                </div>
               </div>
            </div>
          </>
        )}

        {/* Goals Summary */}
        {activeWidgets.goals && (
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 col-span-1 md:col-span-2">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
              <Target size={18} className="text-red-500" />
              나의 목표 현황
            </h3>
            <div className="space-y-4">
              {goals.slice(0, 3).map(goal => (
                <div key={goal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800">{goal.title}</p>
                    <p className="text-xs text-gray-500">{goal.category} · {goal.frequency}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-brand-600">
                      {Math.round((goal.currentValue / goal.targetValue) * 100)}%
                    </div>
                    <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                      <div 
                        className="h-full bg-brand-500 rounded-full" 
                        style={{ width: `${Math.min((goal.currentValue / goal.targetValue) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>
                </div>
              ))}
              {goals.length === 0 && <p className="text-gray-400 text-center py-4">등록된 목표가 없습니다.</p>}
            </div>
          </div>
        )}

        {/* Department Summary (Only if User has access) */}
        {activeWidgets.team && user.role !== 'USER' && (
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 col-span-1">
              <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                <Users size={18} className="text-orange-500" />
                부서 현황 ({user.department})
              </h3>
              <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">전체 부서원</span>
                    <span className="font-bold">12명</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">이번 주 목표 달성자</span>
                    <span className="font-bold text-green-600">8명</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">부서 평균 달성률</span>
                    <span className="font-bold text-brand-600">68%</span>
                  </div>
                  <button className="w-full mt-4 py-2 text-xs text-gray-500 border border-gray-200 rounded hover:bg-gray-50">
                    상세 보기
                  </button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};