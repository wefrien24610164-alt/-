import React from 'react';
import { UserSettings } from '../types';
import { Button } from './Button';
import { Plane, ShoppingBag, Gift, ArrowRight } from 'lucide-react';

interface RewardProps {
  settings: UserSettings;
}

export const Reward: React.FC<RewardProps> = ({ settings }) => {
  // Mock calculation
  const currentSaved = 150000; // Mock saved amount
  const goalAmount = settings.goalAmount || 1000000;
  const progress = Math.min((currentSaved / goalAmount) * 100, 100);

  return (
    <div className="flex flex-col h-full p-6 pb-24 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">보상 실현</h1>

        {/* Goal Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-800 rounded-3xl p-6 relative overflow-hidden mb-8 border border-indigo-500/20 shadow-2xl">
            <div className="absolute top-0 right-0 p-8 bg-indigo-500/20 blur-2xl rounded-full -mr-10 -mt-10"></div>
            
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <p className="text-indigo-300 text-sm font-medium mb-1">나의 목표</p>
                        <h2 className="text-3xl font-bold text-white">{settings.goalName}</h2>
                    </div>
                    <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                        <Gift className="w-6 h-6" />
                    </div>
                </div>

                <div className="mb-2 flex justify-between items-end">
                    <span className="text-4xl font-bold text-white">{Math.floor(progress)}%</span>
                    <span className="text-slate-300 mb-1">{new Intl.NumberFormat('ko-KR').format(currentSaved)} / {new Intl.NumberFormat('ko-KR').format(goalAmount)}</span>
                </div>
                
                <div className="w-full bg-slate-900/50 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                    <div 
                        className="bg-indigo-400 h-full rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>
        </div>

        {/* Flex Mode */}
        <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">Flex 모드</h3>
            <p className="text-slate-400 text-sm mb-4">모은 돈으로 실제로 자신에게 선물하세요!</p>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 hover:border-emerald-500 transition-colors group cursor-pointer">
                    <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-500 group-hover:text-slate-900 transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                    </div>
                    <h4 className="text-white font-bold">새 옷 사기</h4>
                    <p className="text-xs text-slate-500 mt-1">150,000원 달성 시</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 hover:border-emerald-500 transition-colors group cursor-pointer">
                    <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-500 group-hover:text-slate-900 transition-colors">
                        <Plane className="w-5 h-5" />
                    </div>
                    <h4 className="text-white font-bold">제주도 여행</h4>
                    <p className="text-xs text-slate-500 mt-1">500,000원 달성 시</p>
                </div>
            </div>
        </div>

        <div className="mt-8">
            <Button variant="secondary" fullWidth>
                <span className="text-emerald-400">목표 수정하기</span>
                <ArrowRight className="w-4 h-4" />
            </Button>
        </div>
    </div>
  );
};
