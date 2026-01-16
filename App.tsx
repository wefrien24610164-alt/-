import React, { useState, useEffect } from 'react';
import { Setup } from './components/Setup';
import { Dashboard } from './components/Dashboard';
import { SOSMode } from './components/SOSMode';
import { Community } from './components/Community';
import { Reward } from './components/Reward';
import { UserSettings, ViewState } from './types';
import { LayoutDashboard, Users, Trophy, Wallet } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('SETUP');
  const [settings, setSettings] = useState<UserSettings | null>(null);

  // Load settings from local storage on mount (Simulation)
  useEffect(() => {
    const saved = localStorage.getItem('soberRichSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
      setView('DASHBOARD');
    }
  }, []);

  const handleSetupComplete = (newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('soberRichSettings', JSON.stringify(newSettings));
    setView('DASHBOARD');
  };

  const NavButton = ({ target, icon: Icon, label }: { target: ViewState; icon: any; label: string }) => (
    <button 
      onClick={() => setView(target)}
      className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
        view === target ? 'text-emerald-500' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      <Icon className={`w-6 h-6 ${view === target ? 'fill-emerald-500/20' : ''}`} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* Main Content Area */}
      <main className="h-screen w-full mx-auto max-w-md bg-slate-900 shadow-2xl relative overflow-hidden">
        {view === 'SETUP' && (
          <Setup onComplete={handleSetupComplete} />
        )}

        {view === 'DASHBOARD' && settings && (
          <Dashboard settings={settings} onSOS={() => setView('SOS')} />
        )}

        {view === 'SOS' && settings && (
          <SOSMode settings={settings} onExit={() => setView('DASHBOARD')} />
        )}

        {view === 'COMMUNITY' && (
          <Community />
        )}

        {view === 'REWARD' && settings && (
          <Reward settings={settings} />
        )}

        {/* Bottom Navigation */}
        {view !== 'SETUP' && view !== 'SOS' && (
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-around items-center px-2 pb-4 z-40">
             <NavButton target="DASHBOARD" icon={LayoutDashboard} label="홈" />
             <NavButton target="COMMUNITY" icon={Users} label="커뮤니티" />
             <NavButton target="REWARD" icon={Trophy} label="보상" />
          </div>
        )}
      </main>

    </div>
  );
};

export default App;
