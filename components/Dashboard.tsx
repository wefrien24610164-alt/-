import React from 'react';
import { UserSettings } from '../types';
import { REWARD_UNITS } from '../constants';
import { Button } from './Button';
import { TriangleAlert, TrendingUp } from 'lucide-react';

interface DashboardProps {
  settings: UserSettings;
  onSOS: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ settings, onSOS }) => {
  const calculateDays = () => {
    const start = new Date(settings.startDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  };

  const days = calculateDays();
  const totalSaved = days * settings.dailySavings;
  const unit = REWARD_UNITS[settings.currencyUnit];
  const unitsEarned = (totalSaved / unit.price).toFixed(1);

  // Character evolution based on saved amount logic
  const getCharacterImage = (amount: number) => {
    if (amount < 100000) return "https://picsum.photos/id/1025/400/400"; // Poor/Starting (Pug in blanket)
    if (amount < 500000) return "https://picsum.photos/id/1062/400/400"; // Improving (Dog wrapped in towel)
    if (amount < 1000000) return "https://picsum.photos/id/237/400/400"; // Good (Black dog)
    return "https://picsum.photos/id/169/400/400"; // Rich (Dog in park)
  };

  const getCharacterStatus = (amount: number) => {
    if (amount < 100000) return "지갑이 텅 비었어요...";
    if (amount < 500000) return "조금씩 여유가 생기네요!";
    if (amount < 1000000) return "이제 제법 부자 태가 납니다.";
    return "플렉스 할 준비 되셨나요?";
  };

  return (
    <div className="flex flex-col h-full p-6 max-w-md mx-auto overflow-y-auto pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
          <span className="text-emerald-400 font-bold">D+{days}일째</span>
          <span className="text-white ml-2">성공 중 🔥</span>
        </div>
      </div>

      {/* Character Section */}
      <div className="flex-1 flex flex-col items-center justify-center relative mb-8">
        <div className="relative w-64 h-64 rounded-3xl overflow-hidden border-4 border-slate-800 shadow-2xl shadow-emerald-500/10">
            {/* Visual background coins effect (simulated) */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-900 opacity-50 z-0"></div>
            <img 
              src={getCharacterImage(totalSaved)} 
              alt="Character" 
              className="w-full h-full object-cover relative z-10 transition-all duration-500"
            />
        </div>
        
        {/* Money Pile Effect (Simulated via stacking visuals) */}
        <div className="absolute -bottom-4 z-20 bg-slate-800/90 backdrop-blur border border-slate-700 px-6 py-3 rounded-2xl shadow-xl">
           <p className="text-sm text-slate-400 text-center mb-1">{getCharacterStatus(totalSaved)}</p>
        </div>
      </div>

      {/* Main Stats */}
      <div className="space-y-6">
        <div className="text-center animate-pulse-slow">
            <h2 className="text-slate-400 font-medium mb-1">현재까지 번 돈</h2>
            <div className="text-5xl font-black text-white tracking-tight">
                {new Intl.NumberFormat('ko-KR').format(totalSaved)} <span className="text-2xl text-slate-500">원</span>
            </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/40 to-slate-800 border border-emerald-500/30 p-5 rounded-2xl flex items-center justify-between shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <div>
                <p className="text-slate-400 text-sm mb-1">획득한 보상</p>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                    {unit.name} {unitsEarned}개 획득!
                </div>
            </div>
            <div className="text-4xl filter drop-shadow-lg">
                {unit.emoji}
            </div>
        </div>

        {/* SOS Button */}
        <div className="pt-4">
            <Button variant="danger" fullWidth onClick={onSOS} className="relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <TriangleAlert className="w-5 h-5 animate-pulse" />
                <span className="relative z-10">술이 너무 땡겨요 (SOS)</span>
            </Button>
            <p className="text-center text-slate-500 text-xs mt-3">
                위기 상황인가요? 버튼을 눌러 자산을 지키세요.
            </p>
        </div>
      </div>
    </div>
  );
};
