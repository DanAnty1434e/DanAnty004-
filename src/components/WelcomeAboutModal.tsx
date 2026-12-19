import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Gamepad2,
  Calculator,
  Coins,
  Bot,
  User,
  Check,
  ArrowRight,
  Zap,
  Award,
  ShieldCheck,
  School,
  X,
  Heart,
  Globe,
} from 'lucide-react';
import { ClassLevel, CLASS_LEVELS } from '../types';
import { ChristmasLightGarland, ChristmasCornerHolly } from './ChristmasDecorations';
import { CHRISTMAS_ICON_SVG } from '../utils/christmasBadge';

interface WelcomeAboutModalProps {
  isOpen: boolean;
  currentClass?: ClassLevel;
  onSelectClass: (classId: ClassLevel) => void;
  onClose: () => void;
  onOpenMathSolver?: () => void;
  onOpenArcade?: () => void;
}

export function WelcomeAboutModal({
  isOpen,
  currentClass = 'sss',
  onSelectClass,
  onClose,
  onOpenMathSolver,
  onOpenArcade,
}: WelcomeAboutModalProps) {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(currentClass);
  const [activeTab, setActiveTab] = useState<'about' | 'creator' | 'class'>('about');

  if (!isOpen) return null;

  const handleSaveAndContinue = () => {
    onSelectClass(selectedClass);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#5c0f0f] text-white p-6 sm:p-7 relative overflow-hidden border-b-2 border-amber-300/60">
          <div className="absolute top-0 inset-x-0 z-20 pt-0.5">
            <ChristmasLightGarland />
          </div>
          <ChristmasCornerHolly className="w-12 h-12 absolute -bottom-2 -right-2 -rotate-90 opacity-80 pointer-events-none" />
          {/* Subtle Background Glow */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex items-start justify-between gap-4 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-amber-200 font-semibold">
                <img src={CHRISTMAS_ICON_SVG} alt="Dan anty004 Christmas Icon" className="w-6 h-6 rounded-md shadow-xs border border-amber-300/60" />
                <span>Dan anty004</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>Christmas Edition</span>
              </div>

              <h1 className="text-xl sm:text-2xl font-black font-['Outfit',sans-serif] tracking-tight">
                Dan anty004 — Universal Academy &amp; Holy Quran Web Application
              </h1>

              <div className="flex items-center gap-2 pt-0.5 text-xs text-red-100 font-medium">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>Invented by Aliyu Kamal Hamid</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-black/20 hover:bg-black/35 text-white/95 transition-colors shrink-0"
              title="Close intro"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs inside Modal */}
          <div className="relative z-10 flex gap-2 mt-5 pt-3 border-t border-white/20">
            <button
              onClick={() => setActiveTab('about')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'about'
                  ? 'bg-white text-[#991b1b] shadow-sm'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              🌐 What This Web App Is About
            </button>
            <button
              onClick={() => setActiveTab('creator')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'creator'
                  ? 'bg-white text-[#991b1b] shadow-sm'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              👑 Inventor: Aliyu Kamal Hamid
            </button>
            <button
              onClick={() => setActiveTab('class')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'class'
                  ? 'bg-white text-[#991b1b] shadow-sm'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              🎒 Choose Your Class
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* TAB 1: WHAT THE WEB IS ABOUT */}
          {activeTab === 'about' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 font-['Outfit',sans-serif]">
                  What is DanAnty004 Academy?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  DanAnty004 Academy is a next-generation interactive educational platform engineered to make mastering academics exciting, fast, and rewarding for students of all class levels.
                </p>
              </div>

              {/* 4 Pillars of the Web */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-red-50/70 border border-red-200/80 space-y-1.5">
                  <div className="flex items-center space-x-2 text-red-800 font-bold text-xs">
                    <Coins className="w-4 h-4 text-amber-500" />
                    <span>Study & Earn 20 Coins</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Read and complete any subject topic to earn <strong>+20 Coins</strong> and +35 XP directly into your student balance.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200/80 space-y-1.5">
                  <div className="flex items-center space-x-2 text-purple-700 font-bold text-xs">
                    <Gamepad2 className="w-4 h-4 text-purple-600" />
                    <span>15 Mini-Games Arcade</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Use your earned coins (10 coins/play) to compete in 15 speed & logic mini-games across math, science, and coding.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
                  <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs">
                    <Calculator className="w-4 h-4 text-emerald-600" />
                    <span>Ultra-Fast Math Solver</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Input any mathematical equation to receive instant answers with the exact <strong>Method Used</strong> and step-by-step proofs.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
                  <div className="flex items-center space-x-2 text-amber-800 font-bold text-xs">
                    <Bot className="w-4 h-4 text-amber-600" />
                    <span>Real-Time AI Tutor</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Ask instant homework doubts in any subject with low-latency streaming and data-saver network compression.
                  </p>
                </div>
              </div>

              {/* Creator Card Preview */}
              <div className="bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#14532d] text-white p-4 rounded-2xl flex items-center justify-between border border-amber-300/40">
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 font-black flex items-center justify-center text-lg shadow-md">
                    AK
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                      Platform Creator & Inventor
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      Aliyu Kamal Hamid
                    </h4>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('creator')}
                  className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  View Profile &rarr;
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: CREATOR & INVENTOR SPOTLIGHT */}
          {activeTab === 'creator' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="bg-gradient-to-br from-red-50 via-white to-amber-50/50 p-5 rounded-3xl border border-red-200 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#991b1b] text-white flex items-center justify-center text-2xl font-black shadow-lg border-2 border-amber-400">
                    AK
                  </div>

                  <div>
                    <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-wider rounded-md">
                      Inventor &amp; Lead Architect
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit',sans-serif] mt-0.5">
                      Aliyu Kamal Hamid
                    </h3>
                    <p className="text-xs text-slate-500">
                      Creator &amp; Founder of Dan anty004 Academy
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-red-100 pt-3">
                  <p>
                    <strong>Aliyu Kamal Hamid</strong> is the inventor and developer of this web learning platform. He created DanAnty004 Academy with the mission of democratizing high-quality, modern education across science, mathematics, coding, and languages.
                  </p>
                  <p>
                    Aliyu engineered the platform to combine <strong>gamified rewards (Coins &amp; Arcade)</strong>, <strong>instant symbolic mathematical solvers with verified method breakdowns</strong>, and <strong>low-data AI tutoring</strong> so every student can excel regardless of device or network speed.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-white p-2.5 rounded-xl border border-red-200/70 shadow-2xs">
                    <div className="text-xs font-extrabold text-[#991b1b]">5 Tracks</div>
                    <div className="text-[10px] text-slate-500">Curricula</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                    <div className="text-xs font-extrabold text-amber-600">15 Games</div>
                    <div className="text-[10px] text-slate-500">Arcade Arena</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                    <div className="text-xs font-extrabold text-emerald-600">Instant</div>
                    <div className="text-[10px] text-slate-500">Math Solver</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CHOOSE YOUR CLASS */}
          {activeTab === 'class' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Select Your School / Academic Class
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Choose your grade level to personalize recommended topics and mathematical difficulty:
                </p>
              </div>

              <div className="space-y-2">
                {CLASS_LEVELS.map((c) => {
                  const isSelected = selectedClass === c.id;
                  return (
                    <div
                      key={c.id}
                      onClick={() => setSelectedClass(c.id)}
                      className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                        isSelected
                          ? 'border-[#991b1b] bg-red-50/70 shadow-xs'
                          : 'border-slate-200 hover:border-red-300 hover:bg-red-50/30'
                      }`}
                    >
                      <span className="text-2xl p-1 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                        {c.icon}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-[#991b1b]' : 'text-slate-900'}`}>
                            {c.name}
                          </h4>
                          {isSelected && (
                            <span className="px-2 py-0.5 bg-red-700 text-white text-[10px] font-extrabold rounded-md flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              Selected
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-semibold text-red-700">
                          {c.gradeRange}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {c.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer with Class Confirmation & Action Button */}
        <div className="p-4 bg-red-50/40 border-t border-red-200/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-600">
            <span>Selected Class:</span>
            <span className="font-bold text-[#991b1b] bg-red-50 px-2.5 py-1 rounded-lg border border-red-200">
              {CLASS_LEVELS.find((c) => c.id === selectedClass)?.shortName || 'SSS (Grades 10-12)'}
            </span>
          </div>

          <div className="flex gap-2">
            {activeTab !== 'class' && (
              <button
                onClick={() => setActiveTab('class')}
                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition-colors"
              >
                Change Class
              </button>
            )}

            <button
              id="welcome-get-started-btn"
              onClick={handleSaveAndContinue}
              className="px-6 py-2.5 bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#15803d] hover:from-[#7f1d1d] hover:to-[#166534] text-white font-black rounded-xl text-xs transition-all flex items-center space-x-1.5 shadow-md group"
            >
              <span>Start Learning Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
