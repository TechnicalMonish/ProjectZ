'use client';

import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, Bot, X, ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function LessonPage() {
    const [showModal, setShowModal] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    const handleAnswerSubmit = () => {
        setIsSubmitted(true);
        // Hardcoded logic for MVP: Option 0 is correct, others are wrong.
        if (selectedAnswer === 0) {
            setIsCorrect(true);
        } else {
            setIsCorrect(false);
            // Trigger adaptive modal after a brief delay
            setTimeout(() => setShowModal(true), 1500);
        }
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Back Button & Title */}


            {/* Main Content Area (Left 70%) */}
            <div className="w-2/3 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </Link>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Cellular Respiration</h2>
                </div>

                <div className="bg-white flex-1 rounded-2xl border border-slate-200 shadow-sm p-8 overflow-y-auto">
                    <div className="w-full h-2 bg-slate-100 rounded-full mb-8 relative">
                        <div className="absolute top-0 left-0 h-full bg-blue-600 rounded-full" style={{ width: '60%' }}></div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-4">Phase 2: The Krebs Cycle</h3>
                    <p className="text-slate-700 leading-relaxed text-lg mb-6">
                        The Krebs cycle, or citric acid cycle, is a series of chemical reactions used by all aerobic organisms to release stored energy through the oxidation of acetyl-CoA derived from carbohydrates, fats, and proteins into adenosine triphosphate (ATP) and carbon dioxide.
                    </p>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center min-h-[300px] mb-6">
                        <PlayCircle className="w-16 h-16 text-slate-400 mb-4" />
                        <p className="text-slate-500 font-medium text-center max-w-sm">
                            [MVP Placeholder] <br /> Interactive diagram showing the breakdown of Acetyl-CoA.
                        </p>
                    </div>

                    <p className="text-slate-700 leading-relaxed text-lg mb-6">
                        Remember: For every glucose molecule, the Krebs cycle turns twice because glycolysis produces two pyruvate molecules.
                    </p>
                </div>
            </div>

            {/* Assessment Area (Right 30%) */}
            <div className="w-1/3 flex flex-col gap-4 relative">
                <div className="bg-white flex-1 rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        Knowledge Check
                    </h3>

                    <p className="font-medium text-slate-800 mb-6 text-lg tracking-tight">
                        How many times does the Krebs cycle turn for a single molecule of glucose?
                    </p>

                    <div className="space-y-3 mb-8">
                        {['Twice', 'Once', 'Four times', 'Depends on the organism'].map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => !isSubmitted && setSelectedAnswer(idx)}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium ${selectedAnswer === idx
                                    ? 'border-blue-600 bg-blue-50 text-blue-800'
                                    : 'border-slate-200 hover:border-blue-300 text-slate-700'
                                    } ${isSubmitted && selectedAnswer === idx ? (isCorrect ? 'border-green-500 bg-green-50 text-green-800' : 'border-red-500 bg-red-50 text-red-800') : ''}
                  ${isSubmitted ? 'cursor-not-allowed opacity-80' : ''}
                `}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    <div className="mt-auto flex flex-col gap-3">
                        {isSubmitted && (
                            <div className={`p-4 rounded-xl flex items-start gap-3 ${isCorrect ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                                {isCorrect ? <CheckCircle2 className="w-5 h-5 mt-0.5" /> : <AlertCircle className="w-5 h-5 mt-0.5" />}
                                <p className="text-sm font-medium">
                                    {isCorrect ? "Correct! It turns twice because glycolysis creates two pyruvates." : "Incorrect. Think about how many pyruvates are drawn from one glucose."}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={handleAnswerSubmit}
                            disabled={selectedAnswer === null || isSubmitted}
                            className="w-full bg-slate-900 text-white font-semibold py-4 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitted ? 'Continue' : 'Submit Answer'}
                        </button>

                        <button
                            onClick={() => setShowModal(true)}
                            className="w-full bg-slate-100 text-slate-600 font-medium py-3 rounded-xl hover:bg-slate-200 transition-colors"
                        >
                            I&apos;m Stuck
                        </button>
                    </div>
                </div>
            </div>

            {/* The Adaptive Modal Overlay */}
            {showModal && (
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col slide-in">
                        <div className="bg-blue-600 p-6 flex items-center justify-between text-white">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                                    <Bot className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-none">AI Tutor</h3>
                                    <span className="text-blue-100 text-sm">Simplifying concept...</span>
                                </div>
                            </div>
                            <button onClick={() => setShowModal(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-8">
                            <p className="text-slate-800 text-lg leading-relaxed mb-6 font-medium">
                                Let&apos;s look at this differently. Imagine glucose is a large $100 bill, and you want to use it in a vending machine (the Krebs Cycle) that only accepts $50 bills.
                            </p>
                            <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl mb-6">
                                <p className="text-orange-900 font-medium">
                                    First, you have to break the $100 into two $50s. That breaking process is exactly like Glycolysis! <br /><br />
                                    Because you now have <span className="font-bold underline">two</span> $50 bills (pyruvates), you can use the vending machine (Krebs cycle) <span className="font-bold underline">two times</span> to extract all the snacks (energy/ATP).
                                </p>
                            </div>

                            <h4 className="font-bold text-slate-900 mb-3">Quick Check:</h4>
                            <p className="text-slate-700 mb-4">If you started with TWO glucose molecules, how many times would the cycle turn?</p>

                            <div className="flex gap-3">
                                <button onClick={() => { setShowModal(false); setIsSubmitted(false); setSelectedAnswer(null); }} className="flex-1 py-3 border border-slate-300 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-colors">Twice</button>
                                <button onClick={() => { setShowModal(false); setIsSubmitted(false); setSelectedAnswer(null); }} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">Four times <ArrowRight className="w-4 h-4" /></button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const Target = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
);
