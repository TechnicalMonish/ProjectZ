import React from 'react';
import { Target, TrendingUp, Award, BrainCircuit } from 'lucide-react';

export default function MasteryStatsPage() {
    return (
        <div className="flex flex-col gap-6 pb-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Mastery Analytics</h2>
                <p className="text-slate-500 mt-2 text-lg">Deep dive into your learning velocity, strengths, and areas for improvement.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[300px]">
                    <Target className="w-12 h-12 text-slate-300 mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">Knowledge Radar Chart</h3>
                    <p className="text-slate-500 text-center max-w-sm text-sm">
                        [MVP Placeholder] <br /> Imagine a beautiful Recharts spider graph here showing stats across Physics, Chemistry, and Biology.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[300px]">
                    <TrendingUp className="w-12 h-12 text-slate-300 mb-4" />
                    <h3 className="font-bold text-slate-900 mb-2">Learning Velocity Curve</h3>
                    <p className="text-slate-500 text-center max-w-sm text-sm">
                        [MVP Placeholder] <br /> Line chart tracking how quickly you master concepts over a 30-day window.
                    </p>
                </div>
            </div>

            <div className="bg-slate-900 rounded-2xl shadow-sm p-8 text-white mt-4">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <BrainCircuit className="w-6 h-6 text-purple-400" />
                    AI Strengths & Weaknesses Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-sm uppercase tracking-wider text-green-400 font-bold mb-4">Core Strengths</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700"><Award className="w-5 h-5 text-yellow-400" /> High retention on visual definitions.</li>
                            <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700"><Award className="w-5 h-5 text-yellow-400" /> Fast correct answers under 10 seconds.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm uppercase tracking-wider text-orange-400 font-bold mb-4">Focus Areas</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700 text-slate-300">Requires multiple analogies for process cycles (e.g., Krebs Cycle).</li>
                            <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700 text-slate-300">Calculations take 30% longer than average.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
