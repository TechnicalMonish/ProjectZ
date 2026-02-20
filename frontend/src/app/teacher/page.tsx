import React from 'react';
import { Users, AlertTriangle, Activity, Settings2, BarChart3 } from 'lucide-react';

export default function TeacherDashboard() {
    return (
        <div className="flex flex-col gap-8 pb-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Biology 101 - Section A</h2>
                    <p className="text-slate-500">Overview of student mastery and AI interventions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2 hover:bg-slate-50">
                        <Settings2 className="w-4 h-4" />
                        AI Thresholds
                    </button>
                </div>
            </div>

            {/* Health Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Activity className="w-6 h-6" /></div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Class Average Mastery</p>
                            <h3 className="text-2xl font-bold text-slate-900">76%</h3>
                        </div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '76%' }}></div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-red-100 text-red-600 rounded-xl"><AlertTriangle className="w-6 h-6" /></div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">At-Risk Students</p>
                            <h3 className="text-2xl font-bold text-slate-900">4</h3>
                        </div>
                    </div>
                    <p className="text-sm text-red-600 font-medium">Stalling on Cell Division</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-xl"><Users className="w-6 h-6" /></div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Active Today</p>
                            <h3 className="text-2xl font-bold text-slate-900">22 / 24</h3>
                        </div>
                    </div>
                    <p className="text-sm text-green-600 font-medium">High engagement</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Concept Heatmap */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900">Concept Mastery Heatmap</h3>
                        <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                            <BarChart3 className="w-4 h-4" /> View Full Report
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr>
                                    <th className="p-3 text-sm font-medium text-slate-500 border-b border-slate-200">Student</th>
                                    <th className="p-3 text-sm font-medium text-slate-500 border-b border-slate-200 text-center">Photosynthesis</th>
                                    <th className="p-3 text-sm font-medium text-slate-500 border-b border-slate-200 text-center">Respiration</th>
                                    <th className="p-3 text-sm font-medium text-slate-500 border-b border-slate-200 text-center">Mitosis</th>
                                    <th className="p-3 text-sm font-medium text-slate-500 border-b border-slate-200 text-center">Meiosis</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-slate-100 last:border-none">
                                    <td className="p-3 font-medium text-slate-900">Sarah Chen</td>
                                    <td className="p-3"><div className="w-full h-8 bg-green-500 rounded-md" title="92%"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-blue-500 rounded-md" title="Currently Learning"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-slate-200 rounded-md" title="Not Started"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-slate-200 rounded-md" title="Not Started"></div></td>
                                </tr>
                                <tr className="border-b border-slate-100 last:border-none">
                                    <td className="p-3 font-medium text-slate-900 flex items-center gap-2">John Doe <AlertTriangle className="w-4 h-4 text-orange-500" /></td>
                                    <td className="p-3"><div className="w-full h-8 bg-green-400 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-red-400 rounded-md" title="Struggling: 45%"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-slate-200 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-slate-200 rounded-md"></div></td>
                                </tr>
                                <tr className="border-b border-slate-100 last:border-none">
                                    <td className="p-3 font-medium text-slate-900">Emily R.</td>
                                    <td className="p-3"><div className="w-full h-8 bg-green-600 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-green-500 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-green-600 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-blue-500 rounded-md" title="Currently Learning"></div></td>
                                </tr>
                                <tr className="border-b border-slate-100 last:border-none">
                                    <td className="p-3 font-medium text-slate-900 flex items-center gap-2">Michael B. <AlertTriangle className="w-4 h-4 text-orange-500" /></td>
                                    <td className="p-3"><div className="w-full h-8 bg-orange-400 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-orange-400 rounded-md"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-red-500 rounded-md" title="Struggling: 30%"></div></td>
                                    <td className="p-3"><div className="w-full h-8 bg-slate-200 rounded-md"></div></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* AI Intervention Log */}
                <div className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white">AI Intervention Log</h3>
                        <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Live</span>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-white">John Doe</span>
                                <span className="text-xs text-slate-400">2 min ago</span>
                            </div>
                            <p className="text-sm text-slate-300 mb-3">
                                System triggered <span className="text-orange-400">Reinforcement Prompt</span> after 2 failed attempts on Cellular Respiration.
                            </p>
                            <div className="flex gap-2">
                                <button className="text-xs font-medium text-blue-400 hover:text-blue-300">Review generated content</button>
                            </div>
                        </div>

                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-white">Michael B.</span>
                                <span className="text-xs text-slate-400">15 min ago</span>
                            </div>
                            <p className="text-sm text-slate-300 mb-3">
                                Detected high cognitive load (slow response time + erratic interaction). Reduced difficulty baseline to <span className="text-green-400">Level 2</span>.
                            </p>
                            <div className="flex gap-2">
                                <button className="text-xs font-medium text-blue-400 hover:text-blue-300">Override</button>
                            </div>
                        </div>

                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-white">Emily R.</span>
                                <span className="text-xs text-slate-400">1 hr ago</span>
                            </div>
                            <p className="text-sm text-slate-300 mb-3">
                                Mastery threshold reached. Advanced student directly to <span className="text-purple-400">Meiosis Challenge Mode</span>.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
