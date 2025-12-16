import React from 'react';
import { User } from '../types';
import { ShieldCheck } from 'lucide-react';

interface LoginScreenProps {
  users: User[];
  onLogin: (user: User) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ users, onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="bg-brand-100 p-4 rounded-full">
             <ShieldCheck size={48} className="text-brand-600" />
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Step-Up</h1>
        <p className="text-gray-500 mb-8">성장하는 즐거움, 함께 나누는 성과</p>

        <div className="space-y-3">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2">Login As (Demo)</p>
          {users.map(u => (
            <button
              key={u.id}
              onClick={() => onLogin(u)}
              className="w-full py-3 px-4 border border-gray-200 rounded-xl hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-all text-left flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                {u.name[0]}
              </div>
              <div>
                <p className="font-bold text-sm">{u.name} {u.position}</p>
                <p className="text-xs text-gray-400">{u.role} | {u.department}</p>
              </div>
            </button>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100">
           <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-xl transition-colors">
              카카오로 3초만에 시작하기
           </button>
        </div>
      </div>
    </div>
  );
};