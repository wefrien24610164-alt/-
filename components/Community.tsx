import React, { useState } from 'react';
import { MOCK_POSTS, MOCK_RANKING } from '../constants';
import { Heart, MessageCircle, Trophy } from 'lucide-react';

export const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'FEED' | 'RANK'>('FEED');

  return (
    <div className="flex flex-col h-full p-6 pb-24 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">부자 커뮤니티</h1>
        <div className="flex bg-slate-800 rounded-lg p-1">
            <button 
                onClick={() => setActiveTab('FEED')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'FEED' ? 'bg-slate-600 text-white' : 'text-slate-400'}`}
            >
                피드
            </button>
            <button 
                onClick={() => setActiveTab('RANK')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'RANK' ? 'bg-slate-600 text-white' : 'text-slate-400'}`}
            >
                랭킹
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
        {activeTab === 'FEED' ? (
            MOCK_POSTS.map(post => (
                <div key={post.id} className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex gap-3 items-center">
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full"></div>
                            <div>
                                <h3 className="font-bold text-white text-sm">{post.user}</h3>
                                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                    {post.badge}
                                </span>
                            </div>
                        </div>
                        <span className="text-xs text-slate-500">{post.timestamp}</span>
                    </div>
                    
                    <p className="text-slate-300 text-sm mb-3 leading-relaxed">{post.content}</p>
                    
                    {post.image && (
                        <div className="mb-3 rounded-xl overflow-hidden">
                            <img src={post.image} alt="Post content" className="w-full h-48 object-cover" />
                        </div>
                    )}

                    <div className="flex gap-4 border-t border-slate-700 pt-3">
                        <button className="flex items-center gap-1 text-slate-400 text-sm hover:text-emerald-400">
                            <Heart className="w-4 h-4" /> {post.likes}
                        </button>
                        <button className="flex items-center gap-1 text-slate-400 text-sm hover:text-white">
                            <MessageCircle className="w-4 h-4" /> {post.comments}
                        </button>
                    </div>
                </div>
            ))
        ) : (
            <div className="space-y-2">
                {MOCK_RANKING.map((user, idx) => (
                    <div key={user.rank} className={`p-4 rounded-xl flex items-center justify-between ${idx === 0 ? 'bg-gradient-to-r from-yellow-900/40 to-slate-800 border border-yellow-600/30' : 'bg-slate-800 border border-slate-700'}`}>
                        <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 flex items-center justify-center font-bold rounded-full ${idx === 0 ? 'bg-yellow-500 text-black' : 'bg-slate-700 text-slate-300'}`}>
                                {user.rank}
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{user.name}</h3>
                                <p className="text-xs text-slate-400">{user.title}</p>
                            </div>
                        </div>
                        <div className="text-emerald-400 font-bold">
                            {new Intl.NumberFormat('ko-KR').format(user.savedAmount)}원
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};
