import React, { useState, useEffect, useCallback } from 'react';
import { WORD_BANK } from '../data/words';
import { Difficulty, GameStats, Word } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Gamepad2, 
  Volume2, 
  Heart, 
  Flame, 
  Sparkles, 
  Clock, 
  RotateCcw, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  Trophy,
  Crown,
  Zap,
  VolumeX,
  Keyboard
} from 'lucide-react';

interface Phase3GameProps {
  stats: GameStats;
  onUpdateStats: (newStats: Partial<GameStats>) => void;
  onAddXP: (amount: number) => void;
  onUnlockBadge: (badgeId: string) => void;
  onNextPhase: () => void;
}

export const Phase3Game: React.FC<Phase3GameProps> = ({
  stats,
  onUpdateStats,
  onAddXP,
  onUnlockBadge,
  onNextPhase
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userLetters, setUserLetters] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showPhonetics, setShowPhonetics] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [levelCompleted, setLevelCompleted] = useState(false);

  // Filter words by current selected difficulty
  const activeWords = WORD_BANK.filter(w => w.difficulty === selectedDifficulty);
  const currentWord: Word = activeWords[currentWordIndex] || activeWords[0];

  // Reset challenge state when word changes or difficulty changes
  const loadWord = useCallback((index: number) => {
    setCurrentWordIndex(index);
    setUserLetters([]);
    setIsCorrect(null);
    setShowPhonetics(false);
    setTimeLeft(30);
    setIsTimerActive(true);
    soundManager.speakEnglishWord(activeWords[index].word);
  }, [activeWords]);

  useEffect(() => {
    loadWord(0);
  }, [selectedDifficulty]);

  // Countdown timer effect
  useEffect(() => {
    if (!isTimerActive || isCorrect !== null) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          // Time expired -> treat as wrong
          setIsCorrect(false);
          soundManager.playWrong();
          handleLoseHeart();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerActive, isCorrect]);

  const handleLoseHeart = () => {
    const newHearts = Math.max(0, stats.hearts - 1);
    onUpdateStats({ 
      hearts: newHearts,
      streak: 0
    });

    if (newHearts === 0) {
      // Game over state / refill hearts option
    }
  };

  const handleLetterClick = (letter: string) => {
    if (isCorrect === true || stats.hearts <= 0) return;

    if (userLetters.length < currentWord.word.length) {
      const updated = [...userLetters, letter.toUpperCase()];
      setUserLetters(updated);
      soundManager.speakEnglishWord(letter, 1.2);

      // Check automatically on full length
      if (updated.length === currentWord.word.length) {
        const fullWord = updated.join('');
        if (fullWord === currentWord.word.toUpperCase()) {
          // CORRECT ANSWER!
          setIsCorrect(true);
          setIsTimerActive(false);
          soundManager.playCorrect();
          soundManager.speakEnglishWord(currentWord.word);

          // Calculate XP base + streak bonus + speed bonus
          const baseXP = selectedDifficulty === 'easy' ? 50 : selectedDifficulty === 'medium' ? 100 : 150;
          const streakMultiplier = stats.streak >= 10 ? 2.5 : stats.streak >= 5 ? 2.0 : stats.streak >= 3 ? 1.5 : 1.0;
          const speedBonus = timeLeft > 20 ? 30 : timeLeft > 10 ? 15 : 0;
          const totalEarnedXP = Math.round(baseXP * streakMultiplier) + speedBonus;

          const newStreak = stats.streak + 1;
          const newMaxStreak = Math.max(stats.maxStreak, newStreak);
          const newMastered = Array.from(new Set([...stats.wordsMastered, currentWord.id]));

          onAddXP(totalEarnedXP);
          onUpdateStats({
            streak: newStreak,
            maxStreak: newMaxStreak,
            correctCount: stats.correctCount + 1,
            totalAttempts: stats.totalAttempts + 1,
            wordsMastered: newMastered
          });

          // Check streak badges
          if (newStreak >= 5) onUnlockBadge('streak_5');
          if (newStreak >= 10) onUnlockBadge('streak_10');

          // Trigger mini confetti
          confetti({
            particleCount: 40,
            spread: 50,
            origin: { y: 0.7 }
          });
        } else {
          // WRONG ANSWER
          setIsCorrect(false);
          soundManager.playWrong();
          handleLoseHeart();
          onUpdateStats({
            totalAttempts: stats.totalAttempts + 1
          });
        }
      }
    }
  };

  // Physical keyboard typing support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCorrect === true) return;
      if (e.key === 'Backspace') {
        if (userLetters.length > 0) {
          setUserLetters(prev => prev.slice(0, -1));
          setIsCorrect(null);
        }
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleLetterClick(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [userLetters, isCorrect, currentWord]);

  const handleUseHint = () => {
    if (stats.hintsLeft <= 0 || isCorrect === true) return;

    // Fill next correct letter
    const currentPos = userLetters.length;
    if (currentPos < currentWord.word.length) {
      const nextCorrectLetter = currentWord.word[currentPos].toUpperCase();
      handleLetterClick(nextCorrectLetter);
      onUpdateStats({ hintsLeft: stats.hintsLeft - 1 });
    }
  };

  const handleNextWord = () => {
    if (currentWordIndex < activeWords.length - 1) {
      loadWord(currentWordIndex + 1);
    } else {
      // Level completed!
      setLevelCompleted(true);
      soundManager.playVictory();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });

      if (selectedDifficulty === 'hard') {
        onUnlockBadge('p3_master');
      }
    }
  };

  const handleRefillHearts = () => {
    onUpdateStats({ hearts: stats.maxHearts });
    setUserLetters([]);
    setIsCorrect(null);
    setTimeLeft(30);
    setIsTimerActive(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Top Difficulty Tabs */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-indigo-600" />
            <div>
              <h2 className="text-xl font-black text-slate-800">Fase 3: Juego de Deletreo por Niveles</h2>
              <p className="text-xs text-slate-500 font-medium">Escucha la palabra, escribe letra por letra y mantén tu racha.</p>
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => setSelectedDifficulty('easy')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedDifficulty === 'easy'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nivel 1: Fácil
            </button>
            <button
              onClick={() => setSelectedDifficulty('medium')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedDifficulty === 'medium'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nivel 2: Medio
            </button>
            <button
              onClick={() => setSelectedDifficulty('hard')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedDifficulty === 'hard'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nivel 3: Experto
            </button>
          </div>
        </div>

        {/* Live HUD Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 text-xs font-bold">
          <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="text-slate-500">Vidas:</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: stats.maxHearts }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${
                    i < stats.hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="text-slate-500">Racha:</span>
            <span className="text-amber-700 font-black flex items-center gap-1">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              {stats.streak}x
            </span>
          </div>

          <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="text-slate-500">Temporizador:</span>
            <span className={`font-mono font-black flex items-center gap-1 ${
              timeLeft <= 5 ? 'text-rose-600 animate-ping' : 'text-emerald-600'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              {timeLeft}s
            </span>
          </div>

          <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="text-slate-500">Pistas:</span>
            <button
              onClick={handleUseHint}
              disabled={stats.hintsLeft <= 0 || isCorrect === true}
              className="text-amber-800 hover:text-amber-900 font-extrabold bg-amber-100 px-2 py-0.5 rounded border border-amber-300 disabled:opacity-40"
            >
              💡 Usar ({stats.hintsLeft})
            </button>
          </div>
        </div>
      </div>

      {/* Main Challenge Game Board */}
      {stats.hearts <= 0 ? (
        /* Game Over / Refill Hearts Screen */
        <div className="bg-white border border-rose-300 rounded-3xl p-8 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto border border-rose-200">
            <Heart className="w-8 h-8 fill-rose-500" />
          </div>
          <h3 className="text-2xl font-black text-slate-800">¡Te has quedado sin corazones!</h3>
          <p className="text-slate-600 text-xs max-w-md mx-auto font-medium">
            ¡No te preocupes! El profe Jose Jorge te permite recargar tus vidas para continuar practicando y sumando puntos en IE MOVA.
          </p>
          <button
            onClick={handleRefillHearts}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-3 rounded-xl shadow-md transition-transform active:scale-95"
          >
            Recargar 3 Corazones y Continuar
          </button>
        </div>
      ) : (
        /* Active Word Arena */
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
          {/* Top Word Progress */}
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-3">
            <span>Palabra {currentWordIndex + 1} de {activeWords.length}</span>
            <span className="bg-indigo-50 px-3 py-1 rounded-full text-indigo-700 font-black uppercase tracking-wide border border-indigo-100">
              {currentWord.category}
            </span>
          </div>

          {/* Audio & Clue Banner */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => soundManager.speakEnglishWord(currentWord.word)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-6 py-3 rounded-2xl shadow-md transition-transform active:scale-95 flex items-center gap-2 text-sm"
              >
                <Volume2 className="w-5 h-5 animate-pulse" />
                Escuchar Palabra
              </button>

              <button
                onClick={() => soundManager.speakSpelling(currentWord.word)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-3 rounded-2xl border border-slate-200 text-xs flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                Deletreo Lento
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-md mx-auto space-y-1 shadow-sm">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Traducción:</p>
              <p className="text-2xl font-black text-indigo-900">"{currentWord.translation}"</p>
              {showPhonetics && (
                <p className="text-xs text-indigo-700 font-mono mt-1 font-bold">
                  Fonética: [{currentWord.phonetics}]
                </p>
              )}
            </div>
          </div>

          {/* Letter Slot Boxes */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap my-6">
            {Array.from({ length: currentWord.word.length }).map((_, i) => {
              const letter = userLetters[i] || '';
              return (
                <div
                  key={i}
                  className={`w-12 h-14 sm:w-14 sm:h-16 rounded-2xl border-b-4 flex items-center justify-center text-xl sm:text-2xl font-black transition-all ${
                    isCorrect === true
                      ? 'bg-emerald-500 text-white border-emerald-700 shadow-md scale-105'
                      : isCorrect === false
                      ? 'bg-rose-100 border-rose-500 text-rose-700 animate-shake'
                      : letter
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700 scale-105'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}
                >
                  {letter}
                </div>
              );
            })}
          </div>

          {/* Correct / Incorrect Feedback */}
          {isCorrect === true && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-2xl text-center font-black text-sm animate-fade-in space-y-1 shadow-sm">
              <p className="flex items-center justify-center gap-2 text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ¡Correcto! {currentWord.word} = {currentWord.translation}
              </p>
              <p className="text-xs text-amber-800 font-extrabold">
                {stats.streak > 1 ? `🔥 Racha de ${stats.streak}! Multiplicador activo.` : ''}
              </p>
            </div>
          )}

          {isCorrect === false && (
            <div className="bg-rose-50 border border-rose-300 text-rose-800 p-3 rounded-2xl text-center font-bold text-sm animate-fade-in flex items-center justify-center gap-3">
              <span>Palabra incorrecta. Perdiste 1 vida.</span>
              <button
                onClick={() => {
                  setUserLetters([]);
                  setIsCorrect(null);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg text-xs font-bold"
              >
                Reintentar
              </button>
            </div>
          )}

          {/* On-screen Virtual Keyboard */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs text-slate-500 max-w-lg mx-auto font-bold">
              <span className="flex items-center gap-1">
                <Keyboard className="w-3.5 h-3.5" /> Escribe o presiona las letras:
              </span>
              <button
                onClick={() => setShowPhonetics(!showPhonetics)}
                className="text-indigo-600 hover:underline"
              >
                {showPhonetics ? 'Ocultar Fonética' : 'Ver Fonética'}
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 max-w-xl mx-auto">
              {'QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map((char) => (
                <button
                  key={char}
                  onClick={() => handleLetterClick(char)}
                  disabled={isCorrect === true}
                  className="w-9 h-11 sm:w-10 sm:h-12 bg-white hover:bg-indigo-600 text-indigo-950 hover:text-white active:bg-indigo-700 font-extrabold text-sm rounded-xl border border-slate-300 hover:border-indigo-600 shadow-sm transition-transform active:scale-95 disabled:opacity-40"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setUserLetters(prev => prev.slice(0, -1));
                setIsCorrect(null);
              }}
              disabled={userLetters.length === 0 || isCorrect === true}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-40 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Borrar Letra
            </button>

            {isCorrect === true ? (
              <button
                onClick={handleNextWord}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl text-sm shadow-md flex items-center gap-2 animate-bounce-short"
              >
                <span>{currentWordIndex < activeWords.length - 1 ? 'Siguiente Palabra' : '¡Completar Nivel!'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-24" />
            )}
          </div>
        </div>
      )}

      {/* Level Completion Modal */}
      {levelCompleted && (
        <div className="bg-emerald-50 border border-emerald-300 p-8 rounded-3xl text-center space-y-6 shadow-xl">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto border border-emerald-300">
            <Crown className="w-10 h-10 text-emerald-600 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-black text-emerald-950">
              ¡Nivel {selectedDifficulty.toUpperCase()} Completado! 🎉
            </h3>
            <p className="text-emerald-800 text-sm max-w-md mx-auto font-medium">
              Has superado todas las palabras de este nivel. ¡Demuestras gran dominio del vocabulario en inglés!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {selectedDifficulty !== 'hard' && (
              <button
                onClick={() => {
                  setLevelCompleted(false);
                  setSelectedDifficulty(selectedDifficulty === 'easy' ? 'medium' : 'hard');
                }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-3 rounded-2xl text-sm shadow-md flex items-center gap-2"
              >
                <span>Siguiente Nivel de Dificultad</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onNextPhase}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-6 py-3 rounded-2xl text-sm shadow-md flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>Ir a Fase 4: Desafío Boss Final</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
