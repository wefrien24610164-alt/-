import React, { useState } from 'react';
import { UserSettings, RewardUnitType } from '../types';
import { REWARD_UNITS } from '../constants';
import { Button } from './Button';
import { ArrowRight, Wallet, Calendar, Coins } from 'lucide-react';

interface SetupProps {
  onComplete: (settings: UserSettings) => void;
}

export const Setup: React.FC<SetupProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [dailySavings, setDailySavings] = useState<string>('30000');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [currencyUnit, setCurrencyUnit] = useState<RewardUnitType>('CHICKEN');

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete({
        startDate,
        dailySavings: parseInt(dailySavings),
        currencyUnit,
        goalAmount: 1000000, // Default goal
        goalName: '나를 위한 선물'
      });
    }
  };

  const selectedUnit = REWARD_UNITS[currencyUnit];
  const calculatedUnits = (parseInt(dailySavings) / selectedUnit.price).toFixed(1);

  return (
    <div className="flex flex-col h-full p-6 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-2 rounded-full transition-all duration-300 ${s === step ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-700'}`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-slate-700">
                <Calendar className="w-10 h-10 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-bold text-white">언제부터 시작하시나요?</h1>
              <p className="text-slate-400">금주 1일차 날짜를 선택해주세요.</p>
            </div>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white text-center text-lg focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-slate-700">
                <Wallet className="w-10 h-10 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-bold text-white">하루에 얼마를 아끼나요?</h1>
              <p className="text-slate-400">술값, 안주값, 택시비 포함!</p>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₩</span>
              <input 
                type="number" 
                value={dailySavings}
                onChange={(e) => setDailySavings(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 pl-10 text-white text-lg focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="30000"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
             <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-slate-700">
                <Coins className="w-10 h-10 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-bold text-white">무엇으로 환산할까요?</h1>
              <p className="text-emerald-400 font-medium">
                오늘부터 매일 {selectedUnit.name} {calculatedUnits}개씩 버는 거예요!
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {(Object.values(REWARD_UNITS) as any[]).map((unit) => (
                <button
                  key={unit.type}
                  onClick={() => setCurrencyUnit(unit.type)}
                  className={`p-4 rounded-xl border transition-all duration-200 flex flex-col items-center gap-2 ${
                    currencyUnit === unit.type 
                      ? 'bg-emerald-500/10 border-emerald-500 text-white' 
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  <span className="text-3xl">{unit.emoji}</span>
                  <span className="font-bold">{unit.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8">
        <Button onClick={handleNext} fullWidth>
          {step === 3 ? '금주 시작하기' : '다음'}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};
