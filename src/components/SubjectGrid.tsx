import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Code2,
  Languages,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  Trophy,
  BrainCircuit,
  Bot,
  Gamepad2,
  Coins,
  Layers,
  Zap,
  Award,
  School,
  AlarmClock,
  GraduationCap,
  Atom,
  TestTube,
  Dna,
  Wheat,
  Landmark,
  Scale,
  HeartHandshake,
  Compass,
  Receipt,
  Briefcase,
  TrendingUp,
  Palette,
  Music,
  Smile,
  Sun,
  BookMarked,
  Users,
  Moon,
  Snowflake,
} from 'lucide-react';
import { Subject, SubjectId, UserProgress, CLASS_LEVELS } from '../types';
import { CURRICULUM_DATA } from '../data/curriculum';
import {
  ChristmasLightGarland,
  ChristmasHollyIcon,
  ChristmasHangingOrnaments,
  ChristmasCornerHolly,
} from './ChristmasDecorations';
import { CHRISTMAS_ICON_SVG } from '../utils/christmasBadge';

interface SubjectGridProps {
  progress: UserProgress;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectLesson: (lessonId: string) => void;
  onOpenAITutor: () => void;
  onOpenTopics?: () => void;
  onOpenArcade?: () => void;
  onOpenMathSolver?: () => void;
  onOpenClassSelector?: () => void;
  onOpenAboutModal?: () => void;
  onOpenAlarmModal?: () => void;
  onOpenExamPrep?: () => void;
  onOpenQuran?: () => void;
  snowEnabled?: boolean;
  onToggleSnow?: () => void;
}

const ICONS_MAP: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-6 h-6" />,
  Calculator: <Calculator className="w-6 h-6" />,
  FlaskConical: <FlaskConical className="w-6 h-6" />,
  Code2: <Code2 className="w-6 h-6" />,
  Languages: <Languages className="w-6 h-6" />,
  Atom: <Atom className="w-6 h-6" />,
  TestTube: <TestTube className="w-6 h-6" />,
  Dna: <Dna className="w-6 h-6" />,
  Wheat: <Wheat className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Receipt: <Receipt className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  Scale: <Scale className="w-6 h-6" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  Music: <Music className="w-6 h-6" />,
  Smile: <Smile className="w-6 h-6" />,
  Sun: <Sun className="w-6 h-6" />,
  BookMarked: <BookMarked className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Moon: <Moon className="w-6 h-6" />,
};

export function SubjectGrid({
  progress,
  onSelectSubject,
  onSelectLesson,
  onOpenAITutor,
  onOpenTopics,
  onOpenArcade,
  onOpenMathSolver,
  onOpenClassSelector,
  onOpenAboutModal,
  onOpenAlarmModal,
  onOpenExamPrep,
  onOpenQuran,
  snowEnabled = true,
  onToggleSnow,
}: SubjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'science' | 'art' | 'commercial' | 'primary' | 'languages'>('all');

  // Find last or in-progress lesson
  const inProgressLesson =
    CURRICULUM_DATA.flatMap((s) => s.lessons).find((l) => l.id === progress.inProgressLessonId) ||
    CURRICULUM_DATA[0].lessons[0];

  const currentClassDef =
    CLASS_LEVELS.find((c) => c.id === (progress.selectedClass || 'ss3')) || CLASS_LEVELS[5];

  const filteredSubjects = CURRICULUM_DATA.filter((subject) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'science') return subject.category === 'science' || subject.category === 'sciences';
    if (selectedCategory === 'art') return subject.category === 'art' || subject.category === 'arts';
    if (selectedCategory === 'commercial') return subject.category === 'commercial';
    if (selectedCategory === 'primary') return subject.category === 'primary';
    if (selectedCategory === 'languages') return subject.category === 'languages' || subject.id === 'world-languages';
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome & Quick Resume Card — Decorated RED Christmas Edition */}
      <div className="bg-gradient-to-br from-[#991b1b] via-[#b91c1c] to-[#5c0f0f] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl shrink-0 border-2 border-amber-300/55">
        {/* Festive Light Garland along the top trim */}
        <div className="absolute top-0 inset-x-0 z-20 pt-0.5">
          <ChristmasLightGarland />
        </div>
        {/* Hanging swaying baubles in top-right */}
        <ChristmasHangingOrnaments className="z-20" />
        {/* Pine & holly corner swags */}
        <ChristmasCornerHolly className="w-16 h-16 absolute -bottom-2 -left-2 rotate-180 opacity-85 pointer-events-none z-0" />
        <ChristmasCornerHolly className="w-14 h-14 absolute top-2 -left-2 opacity-75 pointer-events-none z-0" />
        <div className="absolute top-[-30px] right-[-20px] w-72 h-72 bg-amber-400 rounded-full opacity-15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-40px] left-12 w-56 h-56 bg-emerald-400 rounded-full opacity-15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-30px] right-24 w-44 h-44 bg-rose-300 rounded-full opacity-15 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-red-100 font-semibold">
              <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold">
                <ChristmasHollyIcon className="w-4 h-4" />
                Christmas Edition
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="tabular-nums">{progress.coins || 0} Coins</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <button
                onClick={onOpenAboutModal}
                className="inline-flex items-center gap-1 text-red-100 hover:text-amber-300 transition-colors"
                title="Invented by Aliyu Kamal Hamid"
              >
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>By Aliyu Kamal Hamid</span>
              </button>
              {onToggleSnow && (
                <>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <button
                    onClick={onToggleSnow}
                    className="inline-flex items-center gap-1 text-white/95 hover:text-amber-300 transition-colors"
                    title="Toggle falling snow animation"
                  >
                    <Snowflake className="w-3.5 h-3.5 text-sky-100" />
                    <span>{snowEnabled ? 'Snow On' : 'Snow Off'}</span>
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              <img
                src={CHRISTMAS_ICON_SVG}
                alt="Dan anty004 Christmas Edition Icon"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-xl border-2 border-amber-300/80 shrink-0"
              />
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-['Outfit',sans-serif] leading-tight [text-wrap:balance] drop-shadow-xs">
                All Subjects Round The World &amp; Exam Prep
              </h1>
            </div>

            <p className="text-red-50/95 text-xs sm:text-base leading-relaxed max-w-2xl">
              Season&apos;s greetings from Dan anty004! Master Sciences, Arts, Commercial, and Primary foundations. Practice for <strong className="text-amber-300">WAEC, JAMB CBT, NECO, BECE</strong>, set study alarms, and explore the full academy this holiday season.
            </p>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {onOpenExamPrep && (
                <button
                  id="hero-exam-prep-btn"
                  onClick={onOpenExamPrep}
                  className="bg-[#5c0f0f] hover:bg-[#450a0a] text-white border border-amber-300/80 px-5 py-3 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all flex items-center space-x-2 group whitespace-nowrap shrink-0"
                >
                  <GraduationCap className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
                  <span>Study for Exams (WAEC / JAMB)</span>
                </button>
              )}

              {onOpenAlarmModal && (
                <button
                  id="hero-study-alarm-btn"
                  onClick={onOpenAlarmModal}
                  className="bg-white/15 hover:bg-white/25 text-white px-4 py-3 rounded-xl font-bold text-xs sm:text-sm border border-white/25 backdrop-blur-xs transition-colors flex items-center space-x-2 group whitespace-nowrap shrink-0"
                >
                  <AlarmClock className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
                  <span>Set Study Alarm</span>
                </button>
              )}

              {onOpenMathSolver && (
                <button
                  id="hero-solve-math-btn"
                  onClick={onOpenMathSolver}
                  className="bg-[#15803d] hover:bg-[#166534] text-white px-4 py-3 rounded-xl font-bold text-xs sm:text-sm border border-amber-300/40 shadow-md transition-all flex items-center space-x-2 group whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4 text-amber-200" />
                  <span>Math Solver</span>
                </button>
              )}

              {onOpenTopics && (
                <button
                  id="hero-explore-topics-btn"
                  onClick={onOpenTopics}
                  className="bg-white/15 hover:bg-white/25 text-white px-4 py-3 rounded-xl font-bold text-xs sm:text-sm border border-white/25 backdrop-blur-xs transition-colors flex items-center space-x-1.5 whitespace-nowrap shrink-0"
                >
                  <Layers className="w-4 h-4 text-amber-300" />
                  <span>Explore Topics</span>
                </button>
              )}

              <button
                id="resume-learning-btn"
                onClick={() => onSelectLesson(inProgressLesson.id)}
                className="bg-amber-400 text-slate-950 px-4 py-3 rounded-xl font-black text-xs sm:text-sm shadow-md hover:bg-amber-300 transition-colors flex items-center space-x-1.5 whitespace-nowrap shrink-0"
              >
                <PlayCircle className="w-4 h-4 fill-[#991b1b] text-white" />
                <span>Resume Lesson</span>
              </button>
            </div>
          </div>

          {/* Class Level Selector & Daily XP Target Card */}
          <div className="lg:col-span-4 space-y-3">
            {/* Class Selector */}
            <div
              onClick={onOpenClassSelector}
              className="cursor-pointer bg-black/20 hover:bg-black/30 backdrop-blur-sm rounded-2xl p-4 border border-amber-200/35 transition flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl p-1 bg-white/15 rounded-xl">{currentClassDef.icon}</span>
                <div>
                  <div className="text-[11px] font-semibold text-red-100">
                    Selected Class Level
                  </div>
                  <div className="text-sm font-bold text-white font-['Outfit',sans-serif]">
                    {currentClassDef.name}
                  </div>
                  <div className="text-[11px] text-amber-300 font-medium">
                    {currentClassDef.gradeRange}
                  </div>
                </div>
              </div>

              <span className="text-xs text-red-100 group-hover:text-white group-hover:translate-x-1 transition-all whitespace-nowrap shrink-0">
                Switch &rarr;
              </span>
            </div>

            {/* Daily XP Target Progress Meter */}
            <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-5 border border-amber-200/35 space-y-3">
              <div className="flex items-center justify-between text-xs text-white">
                <span className="font-bold flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-amber-300" />
                  Daily XP Target
                </span>
                <span className="font-mono tabular-nums font-bold text-white text-sm">
                  {progress.todayXp} / {progress.dailyGoalXp} XP
                </span>
              </div>

              <div className="w-full h-2 bg-black/35 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.round((progress.todayXp / progress.dailyGoalXp) * 100))}%`,
                  }}
                />
              </div>

              <div className="flex justify-between items-center text-xs text-red-100 font-medium tabular-nums">
                <span>{progress.completedLessons.length} topics mastered</span>
                <span className="font-bold text-amber-300">{progress.streakDays} day streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Holy Quran & Islamic Studies Quick Hub Banner */}
      <div
        onClick={onOpenQuran}
        className="cursor-pointer bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 p-5 rounded-3xl border-2 border-emerald-500/40 hover:border-emerald-400 shadow-md hover:shadow-lg transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group text-white"
      >
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700/60 border border-emerald-400/40 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform shadow-sm shrink-0">
            <Moon className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5 flex-wrap">
              <span>Al-Qur'an al-Kareem & Islamic Studies Hub</span>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 rounded-md text-[10px] font-black">
                10 Qira'at + 20 Riwayat + Search Qira'ah + Record Your Voice Studio + Hadith Library
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-white mt-0.5 font-['Outfit',sans-serif]">
              Apply All 10 Qira'at & 20 Riwayat, Search Readings & Record Your Voice across Qur'an & Islam
            </h4>
            <p className="text-xs text-emerald-200/80">
              Explore Nafi' (Warsh & Qalun), 'Asim (Hafs & Shu'bah), Abu 'Amr (Duri & Sousi), Hamzah (Khalaf & Khallad), Ibn Kathir, Ibn 'Amir, Al-Kisa'i, Abu Ja'far, Ya'qub, Khalaf al-'Ashir. Record your own recitation and apply it!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <span className="text-xs font-bold text-emerald-300 group-hover:text-white transition-colors">
            Read Qur'an & Islam &rarr;
          </span>
          <ArrowRight className="w-5 h-5 text-emerald-300 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </div>
      </div>

      {/* 4 Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Exam Prep Banner */}
        <div
          onClick={onOpenExamPrep}
          className="cursor-pointer bg-white p-5 rounded-3xl border-2 border-red-100 hover:border-red-600 shadow-2xs hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-700 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-red-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>Exam Prep</span>
                <span className="px-1.5 py-0.2 bg-red-100 text-red-900 rounded-md text-[10px] font-black">
                  WAEC/JAMB
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">Study for Exams</h4>
              <p className="text-xs text-slate-500">CBT simulation &amp; test grading.</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-red-700 group-hover:translate-x-1 transition-all" />
        </div>

        {/* Study Alarms Banner */}
        <div
          onClick={onOpenAlarmModal}
          className="cursor-pointer bg-white p-5 rounded-3xl border-2 border-amber-100 hover:border-amber-400 shadow-2xs hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
              <AlarmClock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>Study Alarms</span>
                <span className="px-1.5 py-0.2 bg-amber-100 text-amber-900 rounded-md text-[10px] font-black">
                  Custom
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">Set Study Alarm</h4>
              <p className="text-xs text-slate-500">Custom ringtones & notes.</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
        </div>

        {/* Math Solver Banner */}
        <div
          onClick={onOpenMathSolver}
          className="cursor-pointer bg-white p-5 rounded-3xl border-2 border-emerald-100 hover:border-emerald-400 shadow-2xs hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>Math Solver</span>
                <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-900 rounded-md text-[10px] font-black">
                  Step-by-step
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">Solve Any Equation</h4>
              <p className="text-xs text-slate-500">Fast solutions with proof.</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
        </div>

        {/* Arcade Games Banner */}
        <div
          onClick={onOpenArcade}
          className="cursor-pointer bg-white p-5 rounded-3xl border-2 border-purple-100 hover:border-purple-400 shadow-2xs hover:shadow-md transition flex items-center justify-between group"
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider flex items-center gap-1.5">
                <span>15 Mini-Games</span>
                <span className="px-1.5 py-0.2 bg-purple-100 text-purple-900 rounded-md text-[10px] font-black">
                  10 🪙 / Play
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">Arcade Arena</h4>
              <p className="text-xs text-slate-500">Play & test agility.</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
        </div>
      </div>

      {/* Section Header & Category Filter Tabs */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
              All Academic Subjects & Classes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Select a category to explore curricula across Art, Science, Commercial, and Primary levels.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'All Subjects', count: CURRICULUM_DATA.length },
            { id: 'science', label: 'Sciences & STEM', count: CURRICULUM_DATA.filter((s) => s.category === 'science' || s.category === 'sciences').length },
            { id: 'art', label: 'Arts & Humanities', count: CURRICULUM_DATA.filter((s) => s.category === 'art' || s.category === 'arts').length },
            { id: 'commercial', label: 'Commercial & Business', count: CURRICULUM_DATA.filter((s) => s.category === 'commercial').length },
            { id: 'primary', label: 'Primary (Basic 1-6)', count: CURRICULUM_DATA.filter((s) => s.category === 'primary').length },
            { id: 'languages', label: 'World Languages', count: CURRICULUM_DATA.filter((s) => s.category === 'languages' || s.id === 'world-languages').length },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors flex items-center space-x-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#991b1b] text-white shadow-xs border border-amber-300/70'
                  : 'bg-white text-slate-700 hover:bg-red-50 border border-red-200/70'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  selectedCategory === cat.id ? 'text-amber-300' : 'text-slate-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subject Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => {
          const totalLessons = subject.lessons.length;
          const completedInSubject = subject.lessons.filter((l) =>
            progress.completedLessons.includes(l.id)
          ).length;
          const progressPercent = Math.round((completedInSubject / totalLessons) * 100);

          return (
            <div
              key={subject.id}
              className="bg-white p-6 rounded-3xl border border-red-900/12 shadow-sm flex flex-col justify-between hover:border-[#991b1b]/70 hover:shadow-md transition-all group"
            >
              {/* Card Top Banner */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3.5 rounded-2xl bg-red-50 border border-red-100 text-[#991b1b] group-hover:scale-105 group-hover:bg-[#991b1b] group-hover:text-amber-200 group-hover:border-amber-300/70 transition-all">
                    {ICONS_MAP[subject.iconName] || <BookOpen className="w-6 h-6" />}
                  </div>

                  <span className="text-xs font-semibold text-slate-500 capitalize">
                    {subject.category || 'Core'}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                    {subject.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {subject.tagline}
                  </p>
                </div>

                {/* Featured Topic Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {subject.featuredTopics.slice(0, 3).map((topic, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress & Bottom Actions */}
              <div className="pt-6 mt-4 border-t border-slate-100 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>Mastery Progress</span>
                    <span>
                      {completedInSubject}/{totalLessons} Lessons
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-red-100/70 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#991b1b] via-amber-500 to-[#15803d] rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id={`view-curriculum-${subject.id}-btn`}
                    onClick={() => onSelectSubject(subject.id)}
                    className="flex-1 py-2.5 bg-red-50/50 hover:bg-red-100/70 border border-red-200/70 rounded-xl text-xs font-bold text-[#991b1b] transition-colors text-center whitespace-nowrap"
                  >
                    View Track
                  </button>

                  <button
                    id={`explore-subject-${subject.id}-btn`}
                    onClick={() => {
                      const firstLesson = subject.lessons[0];
                      if (firstLesson) {
                        onSelectLesson(firstLesson.id);
                      } else {
                        onSelectSubject(subject.id);
                      }
                    }}
                    className="flex-1 py-2.5 bg-[#991b1b] hover:bg-[#15803d] rounded-xl text-xs font-bold text-white transition-colors text-center shadow-xs flex items-center justify-center space-x-1 whitespace-nowrap"
                  >
                    <span>Start Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
