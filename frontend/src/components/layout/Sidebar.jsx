import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, BarChart2, Users } from 'lucide-react';

export default function Sidebar() {
    return (
        <aside className="w-64 bg-slate-900 h-full flex flex-col hidden md:flex">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                    Project<span className="text-blue-500">Z</span>
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                    <Home className="w-5 h-5" />
                    <span className="font-medium">Dashboard</span>
                </Link>
                <Link href="/path" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                    <BookOpen className="w-5 h-5" />
                    <span className="font-medium">My Path</span>
                </Link>
                <Link href="/mastery" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                    <BarChart2 className="w-5 h-5" />
                    <span className="font-medium">Mastery Stats</span>
                </Link>
                <Link href="/network" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Peer Network</span>
                </Link>
            </nav>

            <div className="p-4 mt-auto">
                <div className="bg-slate-800 rounded-lg p-4">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">AI Engine Status</p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-sm text-slate-200">Adaptive Mode: ON</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
