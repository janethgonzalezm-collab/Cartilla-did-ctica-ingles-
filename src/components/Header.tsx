import React from 'react';
import { Phase, GameStats } from '../types';
import { 
  Sparkles, 
  Heart, 
  Volume2, 
  VolumeX, 
  Settings, 
  Flame, 
  Award,
  GraduationCap,
  Clock,
  Phone
} from 'lucide-react';
import { soundManager } from '../utils/audio';

interface HeaderProps {
  currentPhase: Phase;
  onSelectPhase: (phase: Phase) => void;
  stats: GameStats;
  studentName: string;
  groupName: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTeacherPanel: () => void;
  onOpenAICall?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPhase,
  onSelectPhase,
  stats,
  studentName,
  groupName,
  soundEnabled,
  onToggleSound,
  onOpenTeacherPanel,
  onOpenAICall
}) => {
  const phases = [
    { num: 1 as Phase, name: 'Calentamiento', time: '15m' },
    { num: 2 as Phase, name: 'Aprendizaje', time: '30m' },
    { num: 3 as Phase, name: 'Juego Deletreo', time: '50m' },
    { num: 4 as Phase, name: 'Desafío Final', time: '25m' },
  ];

  return (
    <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-40">
      {/* Top Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center border-b border-indigo-500/50">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="bg-white text-indigo-700 font-black text-lg sm:text-xl px-3 py-1 rounded-xl shadow-md border border-indigo-100 flex items-center gap-1.5 cursor-pointer" onClick={() => onSelectPhase(1)}>
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span>IE MOVA</span>
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              SPELLING MASTER
            </h1>
            <p className="text-xs text-indigo-100 hidden sm:block">
              Actividad diseñada por el <span className="font-bold text-amber-300">profe Jose Jorge Muñoz</span>
            </p>
          </div>
        </div>

        {/* Right Header Status & Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {studentName && (
            <div className="hidden lg:flex items-center gap-2 bg-indigo-700/80 px-3 py-1.5 rounded-full border border-indigo-400/40 text-xs text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold">{studentName}</span>
              {groupName && <span className="opacity-80">({groupName})</span>}
            </div>
          )}

          {/* XP Badge */}
          <div className="bg-amber-400 text-indigo-950 font-black px-3 py-1.5 rounded-full text-xs sm:text-sm flex items-center space-x-1 shadow-md">
            <Award className="w-4 h-4 text-indigo-950" />
            <span>{stats.xp} XP</span>
          </div>

          {/* Hearts Badge */}
          <div className="bg-indigo-700/90 text-white px-3 py-1.5 rounded-full flex items-center space-x-1.5 text-xs sm:text-sm font-bold border border-indigo-400/50">
            <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
            <span>{stats.hearts}/{stats.maxHearts}</span>
          </div>

          {/* AI Voice Call Button */}
          {onOpenAICall && (
            <button
              onClick={onOpenAICall}
              title="Llamada de Voz con IA - Profe Jose Jorge"
              className="px-2.5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black transition-all border border-emerald-300 shadow-md flex items-center gap-1.5 animate-pulse"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">Llamada IA</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Desactivar sonido' : 'Activar sonido'}
            className="p-2 rounded-full bg-indigo-700/80 hover:bg-indigo-500 text-white transition-colors border border-indigo-400/40"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-300" /> : <VolumeX className="w-4 h-4 text-rose-300" />}
          </button>

          {/* Teacher Panel Modal Button */}
          <button
            onClick={onOpenTeacherPanel}
            title="Panel del Docente"
            className="p-2 rounded-full bg-indigo-800 hover:bg-indigo-900 text-white font-bold transition-all border border-indigo-400/50 flex items-center gap-1"
          >
            <Settings className="w-4 h-4 text-amber-300" />
            <span className="text-xs hidden md:inline font-bold">Docente</span>
          </button>
        </div>
      </div>

      {/* Progress Bar Phase Navigation */}
      <nav className="bg-indigo-50 border-b border-indigo-100 flex flex-wrap sm:flex-nowrap min-h-[3.25rem] overflow-x-auto shadow-inner">
        {phases.map((phase) => {
          const isActive = currentPhase === phase.num;
          return (
            <button
              key={phase.num}
              onClick={() => {
                soundManager.playCorrect();
                onSelectPhase(phase.num);
              }}
              className={`flex-1 min-w-[130px] flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-extrabold transition-all border-r border-indigo-100/80 ${
                isActive
                  ? 'bg-white text-indigo-700 border-b-4 border-b-indigo-600 shadow-sm'
                  : 'bg-indigo-50/70 hover:bg-indigo-100/60 text-indigo-900/70'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                  isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-200 text-indigo-800'
                }`}
              >
                {phase.num}
              </span>
              <span className="truncate">{phase.name}</span>
              <span className="text-[10px] opacity-75 font-normal hidden sm:inline-flex items-center gap-0.5">
                <Clock className="w-2.5 h-2.5" />
                {phase.time}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
