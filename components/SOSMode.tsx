import React, { useEffect, useState } from 'react';
import { UserSettings } from '../types';
import { SOS_DISTRACTIONS, REWARD_UNITS } from '../constants';
import { Button } from './Button';
import { X, ShieldCheck, Flame } from 'lucide-react';

interface SOSModeProps {
  settings: UserSettings;
  onExit: () => void;
}

export const SOSMode: React.FC<SOSModeProps> = ({ settings, onExit }) => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const unit = REWARD_UNITS[settings.currencyUnit];
  
  // Calculate potential loss (e.g., 3 days worth or a fixed penalty visualization)
  const potentialLoss = settings.dailySavings * 3;
  const potentialLossUnits = (potentialLoss / unit.price).toFixed(1);

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col p-6 animate-in fade-in zoom-in duration-300">
      
      {/* Header */}
      <div className="flex justify-end">
        <button onClick={onExit} className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Warning Section */}
        <div className="text-center mt-4 mb-8">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Flame className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
                지금 마시면<br/>
                <span className="text-red-500">{unit.name} {potentialLossUnits}마리</span>가 공중분해!
            </h1>
            <p className="text-slate-400">
                {new Intl.NumberFormat('ko-KR').format(potentialLoss)}원이 사라집니다. 정말 괜찮으세요?
            </p>
        </div>

        {/* Timer Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/5"></div>
            <div className="text-5xl font-mono font-bold text-emerald-400 mb-2 tabular-nums tracking-widest">
                {formatTime(timeLeft)}
            </div>
            <p className="text-emerald-600 text-sm font-bold uppercase tracking-wider">
                5분 방어 모드 가동 중
            </p>
        </div>

        {/* Distractions */}
        <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">지금 3만원으로 할 수 있는 것들</h3>
            <div className="grid gap-4">
                {SOS_DISTRACTIONS.map((item, idx) => (
                    <div key={idx} className="bg-slate-800 rounded-xl p-3 flex gap-4 items-center">
                        <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover" />
                        <div>
                            <h4 className="text-white font-bold">{item.title}</h4>
                            <p className="text-slate-400 text-sm">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="pt-6 mt-auto">
        <Button variant="primary" fullWidth onClick={onExit}>
            <ShieldCheck className="w-5 h-5" />
            잘 참아냈어요 (방어 성공)
        </Button>
      </div>
    </div>
  );
};