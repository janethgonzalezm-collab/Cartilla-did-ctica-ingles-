import React, { useState, useEffect } from 'react';
import { WORD_BANK } from '../data/words';
import { Badge, GameStats, LeaderboardEntry, Word } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Crown, 
  Sparkles, 
  Clock, 
  Award, 
  Target, 
  Flame, 
  CheckCircle2, 
  Printer, 
  RefreshCw, 
  GraduationCap, 
  Volume2, 
  ShieldAlert, 
  Zap,
  Users,
  Plus
} from 'lucide-react';

interface Phase4Props {
  stats: GameStats;
  badges: Badge[];
  studentName: string;
  groupName: string;
  onAddXP: (amount: number) => void;
  onUnlockBadge: (badgeId: string) => void;
  onResetGame: () => void;
}

export const Phase4BossAndClosure: React.FC<Phase4Props> = ({
  stats,
  badges,
  studentName,
  groupName,
  onAddXP,
  onUnlockBadge,
  onResetGame
}) => {
  const [activeTab, setActiveTab] = useState<'boss' | 'results' | 'leaderboard' | 'certificate'>('boss');

  // Boss Mode State
  const [bossActive, setBossActive] = useState(false);
  const [bossTimeLeft, setBossTimeLeft] = useState(60);
  const [bossHealth, setBossHealth] = useState(100);
  const [bossScore, setBossScore] = useState(0);
  const [bossWordIndex, setBossWordIndex] = useState(0);
  const [bossInput, setBossInput] = useState('');
  const [bossDefeated, setBossDefeated] = useState(false);

  // Leaderboard State (saved in localStorage)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('iemova_spelling_leaderboard');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [
      { id: '1', name: 'Equipo 6°A - Los Spellers', group: '6°A', xp: 1250, accuracy: 95, streak: 8, date: 'Hoy' },
      { id: '2', name: 'Santiago & Mateo', group: '6°B', xp: 980, accuracy: 88, streak: 6, date: 'Hoy' },
      { id: '3', name: 'Valentina Gómez', group: '6°A', xp: 850, accuracy: 85, streak: 5, date: 'Hoy' }
    ];
  });

  const [newLeaderName, setNewLeaderName] = useState(studentName || '');
  const [newLeaderGroup, setNewLeaderGroup] = useState(groupName || 'Grado 6°A');

  // Boss Words (Hard difficulty words)
  const bossWords = WORD_BANK.filter(w => w.difficulty === 'hard' || w.difficulty === 'medium');
  const currentBossWord: Word = bossWords[bossWordIndex % bossWords.length];

  // Boss Timer Effect
  useEffect(() => {
    if (!bossActive || bossDefeated || bossTimeLeft <= 0) return;

    const timer = setInterval(() => {
      setBossTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setBossActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [bossActive, bossDefeated, bossTimeLeft]);

  const handleStartBoss = () => {
    setBossActive(true);
    setBossTimeLeft(60);
    setBossHealth(100);
    setBossScore(0);
    setBossWordIndex(0);
    setBossInput('');
    setBossDefeated(false);
    soundManager.speakEnglishWord(bossWords[0].word);
  };

  const handleBossInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bossActive || bossDefeated) return;

    if (bossInput.trim().toUpperCase() === currentBossWord.word.toUpperCase()) {
      // Hit Boss!
      soundManager.playCorrect();
      const damage = 20;
      const newHealth = Math.max(0, bossHealth - damage);
      setBossHealth(newHealth);
      setBossScore(prev => prev + 150);
      onAddXP(150);

      if (newHealth <= 0) {
        // Boss Defeated!
        setBossDefeated(true);
        setBossActive(false);
        soundManager.playVictory();
        onUnlockBadge('boss_defeated');
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.5 }
        });
      } else {
        setBossWordIndex(prev => prev + 1);
        setBossInput('');
        soundManager.speakEnglishWord(bossWords[(bossWordIndex + 1) % bossWords.length].word);
      }
    } else {
      soundManager.playWrong();
      setBossInput('');
    }
  };

  const handleSaveToLeaderboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeaderName.trim()) return;

    const totalAttempts = Math.max(1, stats.totalAttempts);
    const accuracyCalc = Math.round((stats.correctCount / totalAttempts) * 100);

    const entry: LeaderboardEntry = {
      id: Date.now().toString(),
      name: newLeaderName.trim(),
      group: newLeaderGroup.trim(),
      xp: stats.xp + bossScore,
      accuracy: accuracyCalc,
      streak: stats.maxStreak,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...leaderboard, entry].sort((a, b) => b.xp - a.xp);
    setLeaderboard(updated);
    try {
      localStorage.setItem('iemova_spelling_leaderboard', JSON.stringify(updated));
    } catch {
      // LocalStorage fallback
    }

    soundManager.playVictory();
    setActiveTab('leaderboard');
  };

  const handleResetLeaderboard = () => {
    if (window.confirm('¿Seguro que deseas reiniciar la tabla de posiciones de la clase?')) {
      setLeaderboard([]);
      try {
        localStorage.removeItem('iemova_spelling_leaderboard');
      } catch {
        // Fallback
      }
    }
  };

  const totalAttempts = Math.max(1, stats.totalAttempts);
  const accuracyPercent = Math.round((stats.correctCount / totalAttempts) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Top Phase Header & Sub-Nav */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Fase 4 (25 min) • Desafío Final & Cierre
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-1">Gran Final & Premiación IE MOVA</h2>
          </div>

          {/* Sub Navigation */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('boss')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'boss'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-300" /> Boss Level
            </button>

            <button
              onClick={() => setActiveTab('results')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'results'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Award className="w-4 h-4 text-emerald-300" /> Mis Resultados
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'leaderboard'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-950" /> Tabla de Posiciones
            </button>

            <button
              onClick={() => setActiveTab('certificate')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'certificate'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-amber-300" /> Certificado
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: BOSS LEVEL MODE */}
      {activeTab === 'boss' && (
        <div className="bg-indigo-600 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-black border border-white/30 inline-flex items-center gap-1">
              <ShieldAlert className="w-4 h-4 text-amber-300" /> Boss Final Contrarreloj (60s)
            </span>
            <h3 className="text-3xl font-black text-white">
              ¡Derrota al Dragón del Deletreo! 🐲
            </h3>
            <p className="text-xs text-indigo-100 font-medium">
              Tienes 60 segundos para deletrear correctamente la mayor cantidad de palabras difíciles en inglés. Cada acierto le resta energía al Boss.
            </p>
          </div>

          {!bossActive && !bossDefeated && (
            <div className="text-center pt-4">
              <button
                onClick={handleStartBoss}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-8 py-4 rounded-2xl text-lg shadow-xl transition-transform transform hover:scale-105"
              >
                ¡Comenzar Desafío Boss! ⚡
              </button>
            </div>
          )}

          {/* Active Boss Fight Screen */}
          {bossActive && (
            <div className="space-y-6">
              {/* Boss Health Bar & Timer */}
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 space-y-2 max-w-lg mx-auto">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-amber-300 flex items-center gap-1">
                    🐲 Dragón del Deletreo
                  </span>
                  <span className="text-white font-mono font-extrabold text-sm">
                    ⏱️ {bossTimeLeft}s
                  </span>
                </div>

                <div className="w-full bg-indigo-900 rounded-full h-4 p-0.5 border border-indigo-400/30">
                  <div
                    className="bg-amber-300 h-full rounded-full transition-all duration-300"
                    style={{ width: `${bossHealth}%` }}
                  />
                </div>
              </div>

              {/* Boss Word Challenge */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-4 max-w-lg mx-auto shadow-xl text-slate-800">
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => soundManager.speakEnglishWord(currentBossWord.word)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2"
                  >
                    <Volume2 className="w-4 h-4" /> Escuchar
                  </button>
                  <span className="text-indigo-900 font-black text-sm bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-100">
                    "{currentBossWord.translation}"
                  </span>
                </div>

                <form onSubmit={handleBossInputSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Escribe la palabra en inglés..."
                    value={bossInput}
                    onChange={(e) => setBossInput(e.target.value)}
                    autoFocus
                    className="w-full bg-slate-50 border border-indigo-300 rounded-xl px-4 py-3 text-center text-xl font-mono uppercase text-indigo-900 font-black tracking-widest focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="submit"
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white font-black py-3 rounded-xl shadow-md"
                  >
                    ¡Atacar Boss! 💥
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Defeated Boss Screen */}
          {bossDefeated && (
            <div className="bg-white border border-emerald-300 p-6 rounded-2xl text-center space-y-4 animate-fade-in shadow-xl text-slate-800">
              <Crown className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
              <h4 className="text-2xl font-black text-slate-800">¡VICTORIA TOTAL! 🏆</h4>
              <p className="text-slate-600 text-xs font-medium">
                Has derrotado al Boss Final acumulando +{bossScore} XP adicionales.
              </p>
              <button
                onClick={() => setActiveTab('results')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-2.5 rounded-xl text-xs shadow-md"
              >
                Ver Mi Puntaje Final
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: RESULTS SUMMARY & BADGES */}
      {activeTab === 'results' && (
        <div className="space-y-8">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-amber-200 p-5 rounded-3xl space-y-1 text-center shadow-lg">
              <Sparkles className="w-6 h-6 text-amber-500 mx-auto" />
              <p className="text-xs text-slate-500 font-extrabold uppercase">Puntaje Total XP</p>
              <p className="text-3xl font-black text-amber-600">{stats.xp + bossScore}</p>
            </div>

            <div className="bg-white border border-emerald-200 p-5 rounded-3xl space-y-1 text-center shadow-lg">
              <Target className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-xs text-slate-500 font-extrabold uppercase">Precisión de Deletreo</p>
              <p className="text-3xl font-black text-emerald-600">{accuracyPercent}%</p>
            </div>

            <div className="bg-white border border-rose-200 p-5 rounded-3xl space-y-1 text-center shadow-lg">
              <Flame className="w-6 h-6 text-rose-500 mx-auto" />
              <p className="text-xs text-slate-500 font-extrabold uppercase">Mejor Racha</p>
              <p className="text-3xl font-black text-rose-600">{stats.maxStreak}x</p>
            </div>

            <div className="bg-white border border-indigo-200 p-5 rounded-3xl space-y-1 text-center shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-indigo-600 mx-auto" />
              <p className="text-xs text-slate-500 font-extrabold uppercase">Palabras Dominadas</p>
              <p className="text-3xl font-black text-indigo-700">{stats.wordsMastered.length}</p>
            </div>
          </div>

          {/* Unlocked Badges Gallery */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" /> Galería de Insignias Desbloqueadas
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                    b.unlocked
                      ? 'bg-amber-50/50 border-amber-300 text-slate-800 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold ${
                      b.unlocked ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {b.unlocked ? '🏆' : '🔒'}
                  </div>
                  <div className="space-y-0.5">
                    <p className={`font-extrabold text-sm ${b.unlocked ? 'text-amber-900' : 'text-slate-400'}`}>
                      {b.title}
                    </p>
                    <p className="text-xs text-slate-500 leading-snug font-medium">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form to Register to Classroom Leaderboard */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Registrar Puntaje en la Tabla de Posiciones IE MOVA
            </h3>

            <form onSubmit={handleSaveToLeaderboard} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nombre / Nombre del Equipo:</label>
                <input
                  type="text"
                  value={newLeaderName}
                  onChange={(e) => setNewLeaderName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 font-bold focus:outline-none focus:border-indigo-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Grupo (Grado):</label>
                <input
                  type="text"
                  value={newLeaderGroup}
                  onChange={(e) => setNewLeaderGroup(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 font-bold focus:outline-none focus:border-indigo-600"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-black py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4" /> Publicar en Tabla de Posiciones
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTABLE CLASSROOM LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black border border-amber-300">
                <Trophy className="w-4 h-4 text-amber-600" /> Proyección en Vivo para Salón de Clases
              </div>
              <h3 className="text-2xl font-black text-slate-800 mt-1">
                Tabla de Posiciones • IE MOVA Sexto Grado
              </h3>
            </div>

            <button
              onClick={handleResetLeaderboard}
              className="px-3 py-1.5 bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 rounded-xl text-xs font-bold border border-slate-200 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reiniciar Tabla
            </button>
          </div>

          {/* Leaderboard Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-800">
              <thead className="text-xs uppercase bg-slate-50 text-slate-500 border-b border-slate-200 font-bold">
                <tr>
                  <th className="px-4 py-3"># Posición</th>
                  <th className="px-4 py-3">Estudiante / Equipo</th>
                  <th className="px-4 py-3">Grupo</th>
                  <th className="px-4 py-3 text-right">Puntaje XP</th>
                  <th className="px-4 py-3 text-right">Precisión</th>
                  <th className="px-4 py-3 text-right">Racha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400 text-xs font-medium">
                      Aún no hay participantes registrados. Completa el juego y publica tu puntaje.
                    </td>
                  </tr>
                ) : (
                  leaderboard.map((entry, idx) => (
                    <tr
                      key={entry.id}
                      className={`hover:bg-slate-50 transition-colors ${
                        idx === 0
                          ? 'bg-amber-50 font-black text-amber-900'
                          : idx === 1
                          ? 'bg-slate-50 text-slate-800'
                          : idx === 2
                          ? 'bg-slate-50/50 text-slate-800'
                          : 'text-slate-700'
                      }`}
                    >
                      <td className="px-4 py-3 font-black">
                        {idx === 0 ? '🥇 1°' : idx === 1 ? '🥈 2°' : idx === 2 ? '🥉 3°' : `${idx + 1}°`}
                      </td>
                      <td className="px-4 py-3 font-bold">{entry.name}</td>
                      <td className="px-4 py-3 text-xs font-medium text-slate-500">{entry.group}</td>
                      <td className="px-4 py-3 text-right font-mono font-black text-amber-700">
                        {entry.xp} XP
                      </td>
                      <td className="px-4 py-3 text-right text-emerald-700 font-extrabold">
                        {entry.accuracy}%
                      </td>
                      <td className="px-4 py-3 text-right text-rose-600 font-black">
                        🔥 {entry.streak}x
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: OFFICIAL CERTIFICATE VIEW */}
      {activeTab === 'certificate' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              onClick={() => window.print()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-md"
            >
              <Printer className="w-4 h-4" /> Imprimir / Guardar Certificado
            </button>
          </div>

          {/* Printable Certificate Canvas */}
          <div className="bg-amber-50/30 p-8 sm:p-12 rounded-3xl border-4 border-indigo-600 text-slate-800 shadow-xl relative overflow-hidden text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-indigo-600 p-0.5 shadow-md flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-amber-300" />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs tracking-widest text-indigo-700 uppercase font-black">
                INSTITUCIÓN EDUCATIVA MOVA • MEDELLÍN
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-serif">
                CERTIFICADO DE HONOR
              </h2>
              <p className="text-xs text-amber-700 uppercase tracking-wider font-extrabold">
                SPELLING MASTER 2026
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed font-medium">
              Se otorga el presente reconocimiento oficial a:
            </p>

            <p className="text-2xl sm:text-3xl font-black text-indigo-900 tracking-wide underline underline-offset-8">
              {studentName || 'Estudiante de Grado Sexto'}
            </p>

            <p className="text-xs text-slate-600 max-w-lg mx-auto font-medium">
              Por haber completado con excelente desempeño pedagógico la sesión de deletreo en inglés de <span className="text-slate-900 font-black">120 minutos</span>, demostrando gran dominio del vocabulario y alcanzando un puntaje de <span className="text-amber-700 font-black">{stats.xp + bossScore} XP</span>.
            </p>

            {/* Certificate Signatures Footer */}
            <div className="pt-8 border-t border-indigo-200 grid grid-cols-2 gap-8 max-w-md mx-auto text-xs">
              <div className="space-y-1">
                <div className="border-b border-indigo-300 pb-1 font-serif text-slate-800 italic font-bold">
                  Jose Jorge Muñoz
                </div>
                <p className="text-[11px] text-slate-700 font-bold">Profe Jose Jorge Muñoz</p>
                <p className="text-[10px] text-slate-500">Docente de Inglés - IE MOVA</p>
              </div>

              <div className="space-y-1">
                <div className="border-b border-indigo-300 pb-1 font-serif text-slate-800 italic font-bold">
                  IE MOVA Medellín
                </div>
                <p className="text-[11px] text-slate-700 font-bold">Sexto Grado</p>
                <p className="text-[10px] text-slate-500">AÑO LECTIVO 2026</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
