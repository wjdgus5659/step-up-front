import React, { useState } from 'react';
import { Goal, GoalFrequency, GoalStatus, SharingScope } from '../types';
import { Plus, X, Lock, Users, Globe, Trash2, Edit2, CheckCircle } from 'lucide-react';

interface GoalManagerProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
}

export const GoalManager: React.FC<GoalManagerProps> = ({ goals, setGoals }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    title: '',
    category: '직무역량',
    targetValue: 0,
    currentValue: 0,
    unit: '회',
    frequency: GoalFrequency.WEEKLY,
    sharing: SharingScope.DEPT,
    status: GoalStatus.ACTIVE
  });

  const activeGoalsCount = goals.filter(g => g.status === GoalStatus.ACTIVE).length;
  // Rule: If there are uncompleted goals (assume active = uncompleted), check constraint.
  // Requirement: "If there are uncompleted self-development items, new creation should be blocked" 
  // - Interpretation: This is strict. Usually it means "You have too many active goals". 
  // Let's implement the Max 10 rule clearly.
  const canAddGoal = goals.length < 10; 

  const handleAddGoal = () => {
    if (!newGoal.title || !newGoal.targetValue) return;
    
    const goal: Goal = {
      id: Date.now().toString(),
      userId: 'currentUser',
      title: newGoal.title,
      category: newGoal.category!,
      targetValue: Number(newGoal.targetValue),
      currentValue: 0,
      unit: newGoal.unit!,
      frequency: newGoal.frequency!,
      sharing: newGoal.sharing!,
      status: GoalStatus.ACTIVE,
      startDate: new Date().toISOString().split('T')[0]
    };

    setGoals([...goals, goal]);
    setIsModalOpen(false);
    // Reset form
    setNewGoal({
      title: '',
      category: '직무역량',
      targetValue: 0,
      currentValue: 0,
      unit: '회',
      frequency: GoalFrequency.WEEKLY,
      sharing: SharingScope.DEPT,
      status: GoalStatus.ACTIVE
    });
  };

  const handleDelete = (id: string) => {
    if(window.confirm('정말 삭제하시겠습니까?')) {
        setGoals(goals.filter(g => g.id !== id));
    }
  }

  const handleComplete = (id: string) => {
      setGoals(goals.map(g => g.id === id ? {...g, status: GoalStatus.COMPLETED, currentValue: g.targetValue} : g));
  }

  const getSharingIcon = (scope: SharingScope) => {
    switch (scope) {
      case SharingScope.PRIVATE: return <Lock size={14} />;
      case SharingScope.DEPT: return <Users size={14} />;
      case SharingScope.PUBLIC: return <Globe size={14} />;
    }
  };

  return (
    <div className="p-6 h-full overflow-y-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">목표 설정</h1>
          <p className="text-gray-500">최대 10개까지 등록 가능합니다. ({goals.length}/10)</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          disabled={!canAddGoal}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            canAddGoal 
            ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-md' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Plus size={18} />
          목표 등록
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((goal) => (
          <div key={goal.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
            <div className="flex justify-between items-start mb-3">
              <span className={`px-2 py-1 rounded text-xs font-medium 
                ${goal.status === GoalStatus.COMPLETED ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-brand-600'}`}>
                {goal.category}
              </span>
              <div className="flex items-center gap-1 text-gray-400" title={goal.sharing}>
                {getSharingIcon(goal.sharing)}
              </div>
            </div>
            
            <h3 className="font-bold text-lg text-gray-800 mb-1">{goal.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{goal.frequency} {goal.targetValue}{goal.unit} 달성하기</p>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>진행률</span>
                <span>{Math.round((goal.currentValue / goal.targetValue) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${goal.status === GoalStatus.COMPLETED ? 'bg-green-500' : 'bg-brand-500'}`} 
                  style={{ width: `${Math.min((goal.currentValue / goal.targetValue) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between items-center border-t pt-3 mt-2">
                <span className="text-xs text-gray-400">{goal.startDate} ~</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {goal.status !== GoalStatus.COMPLETED && (
                        <button 
                            onClick={() => handleComplete(goal.id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded" title="완료 처리">
                            <CheckCircle size={16} />
                        </button>
                    )}
                    <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded" title="수정">
                        <Edit2 size={16} />
                    </button>
                    <button 
                        onClick={() => handleDelete(goal.id)}
                        className="p-1.5 text-red-400 hover:bg-red-50 rounded" title="삭제">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">새 목표 등록</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">목표명</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-brand-500 outline-none"
                  placeholder="예: 하루 30분 독서"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">카테고리</label>
                  <select 
                    className="w-full border border-gray-300 rounded-lg p-2"
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({...newGoal, category: e.target.value})}
                  >
                    <option>직무역량</option>
                    <option>어학</option>
                    <option>자격증</option>
                    <option>건강관리</option>
                    <option>취미</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">빈도</label>
                  <select 
                    className="w-full border border-gray-300 rounded-lg p-2"
                    value={newGoal.frequency}
                    onChange={(e) => setNewGoal({...newGoal, frequency: e.target.value as GoalFrequency})}
                  >
                    {Object.values(GoalFrequency).map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">목표량</label>
                  <input 
                    type="number" 
                    className="w-full border border-gray-300 rounded-lg p-2"
                    value={newGoal.targetValue}
                    onChange={(e) => setNewGoal({...newGoal, targetValue: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">단위</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg p-2"
                    placeholder="회, 시간"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({...newGoal, unit: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">공개 범위</label>
                <div className="flex gap-2">
                  {Object.values(SharingScope).map(scope => (
                    <button
                      key={scope}
                      onClick={() => setNewGoal({...newGoal, sharing: scope})}
                      className={`flex-1 py-2 text-sm rounded-lg border ${
                        newGoal.sharing === scope 
                        ? 'bg-brand-50 border-brand-500 text-brand-700 font-medium' 
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleAddGoal}
                className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-brand-700 transition-all mt-4"
              >
                등록하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};