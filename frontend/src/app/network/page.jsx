import React from 'react';
import { Users, MessagesSquare, Sparkles } from 'lucide-react';

export default function PeerNetworkPage() {
    return (
        <div className="flex flex-col gap-6 pb-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">AI Peer Matchmaking</h2>
                <p className="text-slate-500 mt-2 text-lg">Collaborate with classmates whose learning profiles complement yours.</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
                <div className="relative z-10 w-full md:w-2/3">
                    <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Sparkles className="w-6 h-6 text-yellow-400" />
                        Perfect Match Found
                    </h3>
                    <p className="text-slate-200 text-lg mb-6 leading-relaxed">
                        The engine noticed you have mastered <span className="font-semibold text-white">Photosynthesis</span>, but are struggling slightly with <span className="font-semibold text-white">Respiration</span>.
                        <br /><br />
                        Your classmate <strong>David</strong> has the exact opposite profile. Want to connect for a 15-minute peer tutoring session?
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-slate-100 transition-colors flex items-center gap-2">
                            <MessagesSquare className="w-5 h-5" /> Start Chat
                        </button>
                        <button className="bg-indigo-800/50 border border-indigo-700 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-800 transition-colors">
                            Skip for now
                        </button>
                    </div>
                </div>

                {/* Decorative background element */}
                <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 flex items-center justify-center pointer-events-none hidden md:flex">
                    <Users className="w-64 h-64" />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-4">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Class Leaderboard (Anonymized)</h3>
                <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <span className={`font-bold w-6 text-center ${i === 1 ? 'text-yellow-500' : i === 2 ? 'text-slate-400' : i === 3 ? 'text-orange-600' : 'text-slate-400'}`}>#{i}</span>
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                                    {i === 4 ? 'YOU' : '?'}
                                </div>
                                <span className={`${i === 4 ? 'font-bold text-blue-600' : 'text-slate-700'} font-medium`}>
                                    {i === 4 ? 'Your Current Rank' : 'Anonymous Student'}
                                </span>
                            </div>
                            <span className="font-bold text-slate-900">{950 - (i * 45)} pts</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
