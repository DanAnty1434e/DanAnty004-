import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Flame,
  Zap,
  Award,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  TrendingUp,
  Clock,
  Sparkles,
  UserCheck,
  Printer,
  ChevronRight,
  ShieldCheck,
  Compass,
  Crown,
  Gift,
  Snowflake,
} from 'lucide-react';
import { UserProgress, SubjectId, UserInterestsProfile } from '../types';
import { CURRICULUM_DATA } from '../data/curriculum';
import { ALL_BADGES } from '../data/badges';
import { AIRecommendationsSection } from './AIRecommendationsSection';
import { GamificationLeaderboard } from './GamificationLeaderboard';
import { WeeklyXpChart } from './WeeklyXpChart';
import { ChristmasHollyIcon, ChristmasLightGarland, ChristmasCornerHolly } from './ChristmasDecorations';

interface ProgressDashboardProps {
  progress: UserProgress;
  isEducatorMode: boolean;
  onSelectLesson: (lessonId: string) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onUpdateInterests?: (profile: UserInterestsProfile) => void;
  onOpenExamPrep?: () => void;
}

export function ProgressDashboard({
  progress,
  isEducatorMode,
  onSelectLesson,
  onSelectSubject,
  onUpdateInterests,
  onOpenExamPrep,
}: ProgressDashboardProps) {
  const [dashboardTab, setDashboardTab] = useState<'overview' | 'recommendations' | 'leaderboard'>('overview');

  const allLessons = CURRICULUM_DATA.flatMap((s) => s.lessons);
  const totalLessonsCount = allLessons.length;
  const completedLessonsCount = progress.completedLessons.length;
  const overallProgressPercent = Math.round((completedLessonsCount / totalLessonsCount) * 100);

  // Calculate average quiz score
  const quizAttemptValues = Object.values(progress.quizAttempts);
  const averageScore = quizAttemptValues.length > 0
    ? Math.round(quizAttemptValues.reduce((acc, a) => acc + a.score, 0) / quizAttemptValues.length)
    : 0;

  // Estimated study time (15 mins per completed lesson + 5 mins per quiz)
  const totalMinutesSpent = (completedLessonsCount * 15) + (quizAttemptValues.length * 5);
  const hoursSpent = (totalMinutesSpent / 60).toFixed(1);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16 font-sans">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-red-700 text-xs font-bold uppercase tracking-wider mb-1.5">
              <ChristmasHollyIcon className="w-4 h-4" />
              <span>{isEducatorMode ? 'Christmas Edition · Educator Report' : 'Christmas Edition · Student Hub'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#991b1b] font-['Outfit',sans-serif]">
              {isEducatorMode ? 'Comprehensive Student Mastery Report' : 'Your Holiday Learning Journey & Badges'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Personalized AI paths, multi-disciplinary competency, and competitive league rankings.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {isEducatorMode && (
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition shadow"
              >
                <Printer className="w-4 h-4" />
                <span>Print Report</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Dashboard Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-red-100 pb-3 pt-1">
          <button
            onClick={() => setDashboardTab('overview')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              dashboardTab === 'overview'
                ? 'bg-[#991b1b] text-white shadow-xs'
                : 'bg-red-50/50 text-slate-700 hover:bg-red-100 hover:text-[#991b1b]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Mastery Overview</span>
          </button>

          <button
            onClick={() => setDashboardTab('recommendations')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              dashboardTab === 'recommendations'
                ? 'bg-red-700 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-red-50 hover:text-red-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Recommendations</span>
          </button>

          <button
            onClick={() => setDashboardTab('leaderboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              dashboardTab === 'leaderboard'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Christmas Badges &amp; League</span>
          </button>
        </div>

        {/* 4 Quick Stat Metric Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {/* Level / XP */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <span>Overall Level</span>
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Lvl {progress.level}
            </div>
            <div className="text-xs text-slate-500 font-medium">
              {progress.xp} Total XP earned
            </div>
          </div>

          {/* Active Streak */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <span>Daily Streak</span>
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              {progress.streakDays} Days
            </div>
            <div className="text-xs text-slate-500 font-medium">
              {progress.streakDays >= 3 ? '1.2x XP Boost Active 🔥' : 'Maintain daily habit'}
            </div>
          </div>

          {/* Average Quiz Accuracy */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <span>Avg. Quiz Score</span>
              <Award className="w-4 h-4 text-red-700" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              {averageScore > 0 ? `${averageScore}%` : 'N/A'}
            </div>
            <div className="text-xs text-slate-500 font-medium">
              {quizAttemptValues.length} Quizzes completed
            </div>
          </div>

          {/* Estimated Study Hours */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <span>Engaged Time</span>
              <Clock className="w-4 h-4 text-[#991b1b]" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              {hoursSpent} hrs
            </div>
            <div className="text-xs text-slate-500 font-medium">
              {completedLessonsCount} of {totalLessonsCount} lessons finished
            </div>
          </div>
        </div>
      </div>

      {/* Tab 1: Mastery Overview */}
      {dashboardTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Quick AI Suggestion Preview Strip */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#5c0f0f] text-white shadow-md border-2 border-amber-300/45">
            <ChristmasLightGarland className="pt-0.5 opacity-95" />
            <ChristmasCornerHolly className="w-12 h-12 absolute -bottom-2 -right-2 -rotate-90 opacity-75 pointer-events-none" />
            <div className="relative z-10 p-5 pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="p-3 rounded-2xl bg-black/20 border border-amber-300/40 text-amber-300">
                <Snowflake className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                  Holiday Recommended Next Step
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Discover customized learning suggestions tailored to your quiz results
                </h3>
              </div>
            </div>

            <button
              onClick={() => setDashboardTab('recommendations')}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl transition shadow-sm whitespace-nowrap"
            >
              Explore Recommendations
            </button>
            </div>
          </div>

          {/* Weekly XP Gain & Exam Output Line Chart */}
          <WeeklyXpChart progress={progress} onOpenExamPrep={onOpenExamPrep} />

          {/* Subject Mastery Progress Bars */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Subject Progression & Competency
                </h2>
                <p className="text-xs text-slate-500">
                  Breakdown of beginner, intermediate, and advanced curriculum completion.
                </p>
              </div>
              <span className="text-xs font-bold text-[#991b1b] bg-red-50 border border-red-200 px-3 py-1 rounded-lg">
                {overallProgressPercent}% Total Mastery
              </span>
            </div>

            <div className="space-y-4">
              {CURRICULUM_DATA.map((subject) => {
                const total = subject.lessons.length;
                const completed = subject.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
                const pct = Math.round((completed / total) * 100);

                return (
                  <div key={subject.id} className="space-y-2 p-4 rounded-2xl bg-slate-50/60 border border-slate-100">
                    <div className="flex justify-between items-center text-xs">
                      <button
                        onClick={() => onSelectSubject(subject.id)}
                        className="font-bold text-slate-900 hover:text-red-700 flex items-center gap-1.5 transition-colors"
                      >
                        <span>{subject.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <span className="font-semibold text-slate-600 font-mono">
                        {completed}/{total} Lessons ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-red-100/70 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#991b1b] via-amber-500 to-[#15803d] rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Badges & Achievements Showcase */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-red-200/80 shadow-sm space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#991b1b] font-['Outfit',sans-serif] flex items-center gap-2">
                  <ChristmasHollyIcon className="w-5 h-5" />
                  <span>Christmas Badges &amp; Holiday Honors</span>
                </h2>
                <p className="text-xs text-slate-500">
                  {progress.badges.length} of {ALL_BADGES.length} Christmas Badges Unwrapped
                </p>
              </div>
              <button
                onClick={() => setDashboardTab('leaderboard')}
                className="text-xs font-bold text-[#991b1b] hover:underline"
              >
                View All Christmas Badges &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ALL_BADGES.slice(0, 8).map((badge) => {
                const isUnlocked = progress.badges.includes(badge.id);

                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-2xl border-2 transition-colors flex flex-col justify-between space-y-3 ${
                      isUnlocked
                        ? 'bg-white border-amber-300 shadow-xs'
                        : 'bg-red-50/30 border-red-100 opacity-75'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className={`p-2.5 rounded-xl ${
                        isUnlocked ? 'bg-gradient-to-br from-[#991b1b] to-[#15803d] text-amber-300' : 'bg-red-50 text-red-700/70'
                      }`}>
                        <Gift className="w-5 h-5" />
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                        isUnlocked ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {isUnlocked ? 'Unwrapped' : 'Wrapped'}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {badge.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        {badge.description}
                      </p>
                    </div>

                    <div className="text-[10px] font-medium text-slate-400 pt-1 border-t border-slate-100">
                      {badge.requirement}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Quiz Logs & Assessment History */}
          {quizAttemptValues.length > 0 && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
                Recent Quiz Assessment History
              </h2>

              <div className="divide-y divide-slate-100">
                {quizAttemptValues.map((attempt, i) => {
                  const matchedLesson = allLessons.find((l) => l.id === attempt.lessonId);

                  return (
                    <div key={i} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900">
                          {matchedLesson ? matchedLesson.title : attempt.lessonId}
                        </span>
                        <div className="text-slate-400 text-[11px]">
                          {new Date(attempt.completedAt).toLocaleDateString()} at {new Date(attempt.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          {attempt.durationSeconds && ` • ${attempt.durationSeconds}s duration`}
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className={`px-2.5 py-1 rounded-full font-bold font-mono ${
                          attempt.score >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {attempt.score}% ({attempt.correctCount}/{attempt.totalQuestions})
                        </span>

                        {matchedLesson && (
                          <button
                            onClick={() => onSelectLesson(matchedLesson.id)}
                            className="text-[#991b1b] hover:text-[#15803d] font-semibold"
                          >
                            Review
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Tab 2: AI Recommendations */}
      {dashboardTab === 'recommendations' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AIRecommendationsSection
            progress={progress}
            onSelectLesson={onSelectLesson}
            onUpdateProgress={(updated) => {
              if (onUpdateInterests && updated.interestsProfile) {
                onUpdateInterests(updated.interestsProfile);
              }
            }}
          />
        </motion.div>
      )}

      {/* Tab 3: Gamification & Leaderboard */}
      {dashboardTab === 'leaderboard' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GamificationLeaderboard
            progress={progress}
            onSelectLesson={onSelectLesson}
          />
        </motion.div>
      )}
    </div>
  );
}

