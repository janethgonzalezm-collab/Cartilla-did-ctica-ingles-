import React, { useState } from 'react';
import { INITIAL_WARMUP_WORDS } from '../data/words';
import { Word } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Volume2, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Target, 
  HelpCircle,
  RotateCcw,
  UserCheck
} from 'lucide-react';

interface Phase1WarmupProps {
  studentName: string;
  groupName: string;
  onUpdateProfile: (name: string, group: string) => void;
  onAddXP: (amount: number) => void;
  onUnlockBadge: (badgeId: string) => void;
  onNextPhase: () => void;
}

export const Phase1Warmup: React.FC<Phase1WarmupProps> = ({
  studentName,
  groupName,
  onUpdateProfile,
  onAddXP,
  onUnlockBadge,
  onNextPhase
}) => {
  const [nameInput, setNameInput] = useState(studentName || '');
  const [groupInput, setGroupInput] = useState(groupName || 'Grado 6°A');
  const [isProfileSaved, setIsProfileSaved] = useState(Boolean(studentName));

  // Warmup Quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userLetters, setUserLetters] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completedWords, setCompletedWords] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentWord: Word = INITIAL_WARMUP_WORDS[currentIndex];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateProfile(nameInput.trim(), groupInput.trim());
      setIsProfileSaved(true);
      soundManager.playCorrect();
    }
  };

  const handleLetterClick = (letter: string) => {
    if (isCorrect === true) return;
    if (userLetters.length < currentWord.word.length) {
      const updated = [...userLetters, letter];
      setUserLetters(updated);
      soundManager.speakEnglishWord(letter, 1.2);

      // Check automatically if full word is typed
      if (updated.length === currentWord.word.length) {
        const fullAttempt = updated.join('').toUpperCase();
        if (fullAttempt === currentWord.word.toUpperCase()) {
          setIsCorrect(true);
          soundManager.playCorrect();
          soundManager.speakEnglishWord(currentWord.word);
          onAddXP(50);
          
          if (!completedWords.includes(currentWord.id)) {
            setCompletedWords(prev => [...prev, currentWord.id]);
          }

          // Trigger confetti if all 5 completed
          if (completedWords.length + 1 >= INITIAL_WARMUP_WORDS.length) {
            onUnlockBadge('p1_complete');
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
          }
        } else {
          setIsCorrect(false);
          soundManager.playWrong();
        }
      }
    }
  };

  const handleRemoveLetter = () => {
    if (userLetters.length > 0 && isCorrect !== true) {
      setUserLetters(prev => prev.slice(0, -1));
      setIsCorrect(null);
    }
  };

  const handleNextWord = () => {
    if (currentIndex < INITIAL_WARMUP_WORDS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserLetters([]);
      setIsCorrect(null);
      setShowHint(false);
    } else {
      // Finished all 5 warmup words
      onUnlockBadge('p1_complete');
      onNextPhase();
    }
  };

  const handlePlayAudio = () => {
    soundManager.speakEnglishWord(currentWord.word);
  };

  const isQuizFinished = completedWords.length >= INITIAL_WARMUP_WORDS.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-indigo-600 p-6 sm:p-8 shadow-xl text-white">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-64 h-64 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30">
              <GraduationCap className="w-4 h-4 text-emerald-300" />
              Institución Educativa MOVA • Medellín
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              ¡Bienvenidos a <span className="text-amber-300">Spelling Master</span>!
            </h2>

            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Actividad didáctica de deletreo en inglés diseñada especialmente para estudiantes de <span className="text-amber-300 font-bold">Grado Sexto</span> por el profesor <span className="text-emerald-300 font-bold">Jose Jorge Muñoz</span>.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-indigo-100">
              <span className="flex items-center gap-1 bg-indigo-700/80 px-2.5 py-1 rounded-lg border border-indigo-500/40">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                Duración: 120 minutos
              </span>
              <span className="flex items-center gap-1 bg-indigo-700/80 px-2.5 py-1 rounded-lg border border-indigo-500/40">
                <Target className="w-3.5 h-3.5 text-emerald-300" />
                Meta: 40+ palabras en inglés
              </span>
              <span className="flex items-center gap-1 bg-emerald-500/30 text-emerald-200 px-2.5 py-1 rounded-lg border border-emerald-400/40 font-black animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                NUEVO: Asistente de Llamada por Voz IA en vivo
              </span>
            </div>
          </div>

          {/* Teacher Badge card */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center space-y-2 w-full md:w-auto min-w-[220px]">
            <div className="w-12 h-12 rounded-full bg-amber-400 p-0.5 mx-auto shadow-md">
              <div className="w-full h-full bg-indigo-700 rounded-full flex items-center justify-center font-black text-amber-300 text-lg">
                JJ
              </div>
            </div>
            <div>
              <p className="text-xs text-indigo-200">Diseñado por el docente:</p>
              <p className="font-extrabold text-white text-sm">Profe Jose Jorge Muñoz</p>
              <p className="text-[11px] text-emerald-300 font-semibold">Docente de Inglés • IE MOVA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Session Agenda Overview (120 min breakdown) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-indigo-600 p-4 rounded-2xl space-y-2 shadow-md relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-black text-indigo-600">
            <span>Fase 1 (15 min)</span>
            <span className="bg-indigo-600 text-white px-2 py-0.5 rounded text-[10px] uppercase">Actual</span>
          </div>
          <h4 className="font-black text-slate-800 text-sm">1. Calentamiento</h4>
          <p className="text-xs text-slate-600">Bienvenida, registro y 5 palabras de activación previa.</p>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Fase 2 (30 min)</span>
            <span className="text-slate-400">Siguiente</span>
          </div>
          <h4 className="font-bold text-slate-700 text-sm">2. Aprendizaje Guiado</h4>
          <p className="text-xs text-slate-500">Exploración de vocabulario por categorías con audio y fonética.</p>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Fase 3 (50 min)</span>
            <span className="text-slate-400">Núcleo</span>
          </div>
          <h4 className="font-bold text-slate-700 text-sm">3. Juego por Niveles</h4>
          <p className="text-xs text-slate-500">3 niveles de dificultad con puntos, rachas, vidas y pistas.</p>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Fase 4 (25 min)</span>
            <span className="text-slate-400">Cierre</span>
          </div>
          <h4 className="font-bold text-slate-700 text-sm">4. Desafío Final</h4>
          <p className="text-xs text-slate-500">Modo contrarreloj, tabla de posiciones y certificado.</p>
        </div>
      </div>

      {/* Student/Group Profile Registration Form */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-black text-slate-800">Registro de Estudiante o Equipo</h3>
          </div>
          {isProfileSaved && (
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Registrado
            </span>
          )}
        </div>

        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Nombre del Estudiante / Equipo:</label>
            <input
              type="text"
              placeholder="Ej. Maria Fernanda / Los Spellers"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800 text-sm focus:outline-none focus:border-indigo-600 font-medium"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Grupo o Sección:</label>
            <input
              type="text"
              placeholder="Ej. Grado 6°A"
              value={groupInput}
              onChange={(e) => setGroupInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800 text-sm focus:outline-none focus:border-indigo-600 font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2.5 px-4 rounded-xl transition-all shadow-md text-sm flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            {isProfileSaved ? 'Actualizar Nombre' : 'Guardar y Comenzar'}
          </button>
        </form>
      </div>

      {/* Mini Warm-up Challenge */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-black text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md border border-amber-200">
              Mini-Reto de Calentamiento
            </span>
            <h3 className="text-xl font-black text-slate-800 mt-2">
              Demuestra tu conocimiento previo (5 palabras)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Escucha la palabra o lee la pista en español y completa las letras. Ganarás 50 XP por cada palabra.
            </p>
          </div>

          {/* Progress Indicators */}
          <div className="flex items-center gap-2">
            {INITIAL_WARMUP_WORDS.map((w, idx) => {
              const isDone = completedWords.includes(w.id);
              const isCurrent = idx === currentIndex;
              return (
                <div
                  key={w.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setUserLetters([]);
                    setIsCorrect(null);
                  }}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs cursor-pointer transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : isCurrent
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-300 scale-110 shadow-md'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {isDone ? '✓' : idx + 1}
                </div>
              );
            })}
          </div>
        </div>

        {/* Word Challenge Display */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
            <span>Palabra {currentIndex + 1} de {INITIAL_WARMUP_WORDS.length}</span>
            <span className="text-indigo-600 font-black">CATEGORÍA: {currentWord.category.toUpperCase()}</span>
          </div>

          {/* Clue & Audio Button */}
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center gap-3">
              <button
                onClick={handlePlayAudio}
                className="p-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-transform active:scale-95 flex items-center gap-2 font-black text-sm px-5"
              >
                <Volume2 className="w-5 h-5 animate-pulse" />
                Escuchar Palabra
              </button>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm max-w-md mx-auto space-y-1">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Traducción / Pista:</p>
              <p className="text-xl font-black text-indigo-900">"{currentWord.translation}"</p>
              <p className="text-xs text-slate-500 italic font-serif">{currentWord.clue}</p>
            </div>
          </div>

          {/* Letter Slots */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap my-4">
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

          {/* Correct / Incorrect Message Banner */}
          {isCorrect === true && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-xl font-black text-sm animate-fade-in flex items-center justify-center gap-2 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ¡Excelente! {currentWord.word} = {currentWord.translation}. (+50 XP)
            </div>
          )}

          {isCorrect === false && (
            <div className="bg-rose-50 border border-rose-300 text-rose-800 p-3 rounded-xl font-bold text-sm animate-fade-in flex items-center justify-center gap-2">
              <span>¡Inténtalo de nuevo! Borra e ingresa las letras correctas.</span>
              <button
                onClick={handleRemoveLetter}
                className="bg-rose-600 text-white px-3 py-1 rounded-lg text-xs font-bold hover:bg-rose-700"
              >
                Borrar
              </button>
            </div>
          )}

          {/* On-screen Letter Keyboard Options */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-bold text-slate-500">Selecciona las letras en orden:</p>
            <div className="flex flex-wrap justify-center gap-1.5 max-w-lg mx-auto">
              {getLetterOptions(currentWord.word).map((char, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLetterClick(char)}
                  disabled={isCorrect === true}
                  className="w-10 h-11 sm:w-11 sm:h-12 bg-white hover:bg-indigo-600 text-indigo-950 hover:text-white active:bg-indigo-700 font-extrabold text-base rounded-xl border border-slate-300 hover:border-indigo-600 shadow-sm transition-transform active:scale-95 disabled:opacity-50"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              onClick={handleRemoveLetter}
              disabled={userLetters.length === 0 || isCorrect === true}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-40 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Borrar letra
            </button>

            <button
              onClick={() => setShowHint(!showHint)}
              className="px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold rounded-xl border border-amber-300 flex items-center gap-1"
            >
              <HelpCircle className="w-4 h-4 text-amber-700" /> {showHint ? `Fonética: [${currentWord.phonetics}]` : 'Ver Fonética'}
            </button>

            {isCorrect === true ? (
              <button
                onClick={handleNextWord}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl text-sm shadow-md flex items-center gap-2 animate-bounce-short"
              >
                <span>{currentIndex < INITIAL_WARMUP_WORDS.length - 1 ? 'Siguiente Palabra' : '¡Completar Fase 1!'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-24" />
            )}
          </div>
        </div>

        {/* Phase Completion Banner */}
        {isQuizFinished && (
          <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-3xl text-center space-y-4 shadow-xl">
            <div className="inline-flex p-3 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300">
              <Award className="w-8 h-8 text-emerald-600 animate-bounce" />
            </div>
            <h3 className="text-2xl font-black text-emerald-950">¡Fase 1 Completada con Éxito! 🎉</h3>
            <p className="text-sm text-emerald-800 max-w-lg mx-auto font-medium">
              Has demostrado excelente conocimiento previo. Desbloqueaste la insignia <span className="text-amber-800 font-extrabold bg-amber-100 px-2 py-0.5 rounded">"Speller Novato 🥉"</span> y ganaste <span className="text-emerald-900 font-black">250 XP</span>.
            </p>
            <button
              onClick={onNextPhase}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-8 py-3.5 rounded-2xl text-base shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-3 mx-auto"
            >
              <BookOpen className="w-5 h-5" />
              <span>Ir a Fase 2: Aprendizaje Guiado</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to generate shuffled keyboard tiles for a word
function getLetterOptions(word: string): string[] {
  const letters = word.toUpperCase().split('');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const extraNeeded = Math.max(8 - letters.length, 3);
  
  const extras: string[] = [];
  for (let i = 0; i < extraNeeded; i++) {
    const randomChar = alphabet[Math.floor(Math.random() * alphabet.length)];
    if (!letters.includes(randomChar)) {
      extras.push(randomChar);
    }
  }

  const combined = [...letters, ...extras];
  // Deterministic shuffle simulation based on word length to prevent re-shuffling on every render
  return combined.sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0));
}
