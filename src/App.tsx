import React, { useState, useEffect } from 'react';
import { Phase, GameStats, Badge } from './types';
import { INITIAL_BADGES } from './data/badges';
import { soundManager } from './utils/audio';
import { Header } from './components/Header';
import { Phase1Warmup } from './components/Phase1Warmup';
import { Phase2Guided } from './components/Phase2Guided';
import { Phase3Game } from './components/Phase3Game';
import { Phase4BossAndClosure } from './components/Phase4BossAndClosure';
import { TeacherPanelModal } from './components/TeacherPanelModal';
import { AICallAssistant } from './components/AICallAssistant';

export default function App() {
  const [currentPhase, setCurrentPhase] = useState<Phase>(1);
  const [isAICallTriggered, setIsAICallTriggered] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('iemova_student_name') || '';
  });
  const [groupName, setGroupName] = useState<string>(() => {
    return localStorage.getItem('iemova_group_name') || 'Grado 6°A';
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState<boolean>(false);

  // Game Stats
  const [stats, setStats] = useState<GameStats>({
    xp: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    totalAttempts: 0,
    hearts: 3,
    maxHearts: 3,
    hintsLeft: 3,
    wordsMastered: [],
    bossDefeated: false
  });

  // Badges
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);

  const handleUpdateProfile = (name: string, group: string) => {
    setStudentName(name);
    setGroupName(group);
    try {
      localStorage.setItem('iemova_student_name', name);
      localStorage.setItem('iemova_group_name', group);
    } catch {
      // Fallback
    }
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setSoundEnabled(next);
  };

  const handleAddXP = (amount: number) => {
    setStats(prev => ({
      ...prev,
      xp: prev.xp + amount
    }));
  };

  const handleUpdateStats = (newStats: Partial<GameStats>) => {
    setStats(prev => ({
      ...prev,
      ...newStats
    }));
  };

  const handleUnlockBadge = (badgeId: string) => {
    setBadges(prev =>
      prev.map(b => {
        if (b.id === badgeId && !b.unlocked) {
          return { ...b, unlocked: true, unlockedAt: new Date().toLocaleTimeString() };
        }
        return b;
      })
    );
  };

  const handleResetGame = () => {
    setStats({
      xp: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      totalAttempts: 0,
      hearts: 3,
      maxHearts: 3,
      hintsLeft: 3,
      wordsMastered: [],
      bossDefeated: false
    });
    setBadges(INITIAL_BADGES);
    setCurrentPhase(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Application Header */}
      <Header
        currentPhase={currentPhase}
        onSelectPhase={(phase) => setCurrentPhase(phase)}
        stats={stats}
        studentName={studentName}
        groupName={groupName}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenTeacherPanel={() => setIsTeacherModalOpen(true)}
        onOpenAICall={() => setIsAICallTriggered(true)}
      />

      {/* Active Phase Component View */}
      <main className="flex-1 pb-16">
        {currentPhase === 1 && (
          <Phase1Warmup
            studentName={studentName}
            groupName={groupName}
            onUpdateProfile={handleUpdateProfile}
            onAddXP={handleAddXP}
            onUnlockBadge={handleUnlockBadge}
            onNextPhase={() => setCurrentPhase(2)}
          />
        )}

        {currentPhase === 2 && (
          <Phase2Guided
            onAddXP={handleAddXP}
            onUnlockBadge={handleUnlockBadge}
            onNextPhase={() => setCurrentPhase(3)}
          />
        )}

        {currentPhase === 3 && (
          <Phase3Game
            stats={stats}
            onUpdateStats={handleUpdateStats}
            onAddXP={handleAddXP}
            onUnlockBadge={handleUnlockBadge}
            onNextPhase={() => setCurrentPhase(4)}
          />
        )}

        {currentPhase === 4 && (
          <Phase4BossAndClosure
            stats={stats}
            badges={badges}
            studentName={studentName}
            groupName={groupName}
            onAddXP={handleAddXP}
            onUnlockBadge={handleUnlockBadge}
            onResetGame={handleResetGame}
          />
        )}
      </main>

      {/* Teacher Management Modal */}
      <TeacherPanelModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        currentPhase={currentPhase}
        onSelectPhase={(phase) => setCurrentPhase(phase)}
        stats={stats}
        onAddXP={handleAddXP}
        onResetGame={handleResetGame}
      />

      {/* AI Voice Call Assistant Widget & Modal */}
      <AICallAssistant
        studentName={studentName}
        groupName={groupName}
        onAddXP={handleAddXP}
        forceOpen={isAICallTriggered}
        onCloseCall={() => setIsAICallTriggered(false)}
      />

      {/* Footer Status Bar */}
      <footer className="bg-slate-900 text-slate-300 py-3.5 px-6 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="font-extrabold text-white">SPELLING MASTER</span>
            <span className="text-slate-400">• Institución Educativa MOVA (Medellín)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-slate-300">
              Actividad diseñada por el <span className="text-amber-300 font-bold">profe Jose Jorge Muñoz</span> para Grado Sexto.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
