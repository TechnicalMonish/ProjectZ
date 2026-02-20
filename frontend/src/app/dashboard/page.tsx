import React from 'react';
import { ArrowRight, BookOpen, BrainCircuit, PlayCircle, Award, Target, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8 pb-8">
            {/* Hero Welcome Section */}
            <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome back, Sarah! 👋</h2>
                        <p className="text-slate-600 max-w-2xl text-lg">
                            You requested more visual examples last time, so we&apos;ve queued up an interactive diagram for today&apos;s lesson on <span className="font-semibold text-blue-600">Cellular Respiration</span>.
                        </p>
                    </div>
                    <Link href="/learning/cellular-respiration" className="flex-shrink-0 group">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-md shadow-blue-200 transition-all flex items-center gap-3">
                            <PlayCircle className="w-6 h-6" />
                            Resume Lesson
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </section>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                        <Target className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Overall Mastery</p>
                        <h3 className="text-2xl font-bold text-slate-900">78%</h3>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-lg text-green-600">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Modules Completed</p>
                        <h3 className="text-2xl font-bold text-slate-900">12 / 40</h3>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                        <BrainCircuit className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Current Focus</p>
                        <h3 className="text-xl font-bold text-slate-900 truncate">Biology 101</h3>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Learning Velocity</p>
                        <h3 className="text-2xl font-bold text-slate-900">Fast</h3>
                    </div>
                </div>
            </div>

            {/* Visual Learning Path */}
            <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold text-slate-900">Your Adaptive Path</h3>
                    <button className="text-blue-600 font-medium hover:text-blue-700 text-sm flex items-center gap-1">
                        View full curriculum <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="relative">
                    {/* Connector Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0 hidden md:block"></div>

                    <div className="flex flex-col md:flex-row justify-between relative z-10 gap-6">

                        {/* Mastered Node */}
                        <div className="flex flex-col items-center flex-1">
                            <div className="w-16 h-16 rounded-full bg-green-100 border-4 border-white shadow-md flex items-center justify-center text-green-600 mb-3 relative">
                                <div className="absolute -bottom-2 bg-green-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ring-2 ring-white">Mastered</div>
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <h4 className="font-semibold text-slate-900 text-center">Photosynthesis</h4>
                            <p className="text-xs text-slate-500 text-center mt-1">Score: 92%</p>
                        </div>

                        {/* Current Focus Node */}
                        <div className="flex flex-col items-center flex-1">
                            <div className="w-20 h-20 rounded-full bg-blue-600 border-4 border-blue-100 shadow-xl shadow-blue-200 flex items-center justify-center text-white mb-3 relative animate-pulse-slow">
                                <div className="absolute -bottom-2 bg-blue-800 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ring-2 ring-white shadow-sm">Current Focus</div>
                                <PlayCircle className="w-8 h-8" />
                            </div>
                            <h4 className="font-bold text-slate-900 text-center">Cellular Respiration</h4>
                            <p className="text-xs text-blue-600 font-medium text-center mt-1">In Progress</p>
                        </div>

                        {/* Needs Review Node */}
                        <div className="flex flex-col items-center flex-1">
                            <div className="w-16 h-16 rounded-full bg-yellow-100 border-4 border-white shadow-md flex items-center justify-center text-yellow-600 mb-3 relative">
                                <div className="absolute -bottom-2 bg-yellow-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ring-2 ring-white">AI Suggestion</div>
                                <BrainCircuit className="w-6 h-6" />
                            </div>
                            <h4 className="font-semibold text-slate-900 text-center">ATP Synthetase</h4>
                            <p className="text-xs text-slate-500 text-center mt-1 text-balance">Weakness Detected</p>
                        </div>

                        {/* Locked Node */}
                        <div className="flex flex-col items-center flex-1 opacity-50">
                            <div className="w-16 h-16 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center text-slate-400 mb-3">
                                <Target className="w-6 h-6" />
                            </div>
                            <h4 className="font-semibold text-slate-500 text-center">Cell Division</h4>
                            <p className="text-xs text-slate-400 text-center mt-1">Locked</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <Award className="w-5 h-5 text-purple-600" />
                        Recent Achievements
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-2xl">⚡</div>
                            <div>
                                <h4 className="font-bold text-slate-900">Swift Learner</h4>
                                <p className="text-sm text-slate-500">Completed 3 quizzes accurately under 5 minutes.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-2xl">🧠</div>
                            <div>
                                <h4 className="font-bold text-slate-900">Concept Master</h4>
                                <p className="text-sm text-slate-500">Aced the difficult review section on Thermodynamics.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-slate-900 rounded-2xl p-6 shadow-sm text-white">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        AI Intervention Log
                    </h3>
                    <p className="text-slate-400 text-sm mb-6">Here is how the engine adjusted your path recently:</p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2"></span>
                            <p className="text-sm text-slate-300">Switched from text-heavy definitions to a video diagram after detecting slower reading pace on Biology 101.</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2"></span>
                            <p className="text-sm text-slate-300">Skipped redundant basic questions because you showed high mastery in pre-assessment.</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2"></span>
                            <p className="text-sm text-slate-300">Scheduled &apos;ATP Synthetase&apos; for review tomorrow based on memory decay prediction curve.</p>
                        </li>
                    </ul>
                </section>
            </div>

        </div>
    );
}
