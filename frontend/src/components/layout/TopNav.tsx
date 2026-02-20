import React from 'react';
import { Bell, Flame, UserCircle2 } from 'lucide-react';

export default function TopNav() {
    return (
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-10 w-full">
            <div className="flex items-center gap-2 md:hidden">
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                    Project<span className="text-blue-600">Z</span>
                </h1>
            </div>

            <div className="flex-1 flex justify-center">
                {/* Streak counter */}
                <div className="hidden md:flex items-center gap-2 bg-orange-50 border border-orange-100 text-orange-600 px-4 py-1.5 rounded-full font-medium shadow-sm transition-transform hover:scale-105 cursor-pointer">
                    <Flame className="w-4 h-4" />
                    <span>7 Day Streak!</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-full transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-900 leading-none">Sarah Chen</p>
                        <p className="text-xs text-slate-500 mt-1">Student</p>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <UserCircle2 className="w-8 h-8" />
                    </button>
                </div>
            </div>
        </header>
    );
}
