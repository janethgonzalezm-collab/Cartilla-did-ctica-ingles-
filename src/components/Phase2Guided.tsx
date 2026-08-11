import React, { useState } from 'react';
import { WORD_BANK, CATEGORIES } from '../data/words';
import { Category, Word } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  BookOpen, 
  Volume2, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Award,
  Layers,
  HelpCircle,
  Keyboard
} from 'lucide-react';

interface Phase2GuidedProps {
  onAddXP: (amount: number) => void;
  onUnlockBadge: (badgeId: string) => void;
  onNextPhase: () => void;
}

export const Phase2Guided: React.FC<Phase2GuidedProps> = ({
  onAddXP,
  onUnlockBadge,
  onNextPhase
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [exploredWordIds, setExploredWordIds] = useState<string[]>([]);
  const [activePracticeWordId, setActivePracticeWordId] = useState<string | null>(null);
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceSuccess, setPracticeSuccess] = useState<boolean | null>(null);

  // Filter word bank
  const filteredWords = WORD_BANK.filter(w => {
    const matchesCategory = selectedCategory === 'all' || w.category === selectedCategory;
    const matchesQuery = 
      w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.translation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleSpeak = (word: Word) => {
    soundManager.speakEnglishWord(word.word);
    markExplored(word.id);
  };

  const handleSpelling = (word: Word) => {
    soundManager.speakSpelling(word.word);
    markExplored(word.id);
  };

  const markExplored = (wordId: string) => {
    if (!exploredWordIds.includes(wordId)) {
      const updated = [...exploredWordIds, wordId];
      setExploredWordIds(updated);
      onAddXP(10); // +10 XP per explored word in dict

      if (updated.length === 5) {
        onUnlockBadge('p2_explorer');
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleTestPractice = (word: Word) => {
    if (practiceInput.trim().toUpperCase() === word.word.toUpperCase()) {
      setPracticeSuccess(true);
      soundManager.playCorrect();
      markExplored(word.id);
      onAddXP(20);
    } else {
      setPracticeSuccess(false);
      soundManager.playWrong();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-indigo-600 p-6 sm:p-8 rounded-3xl shadow-xl text-white space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30">
              <BookOpen className="w-4 h-4 text-amber-300" />
              Fase 2 (30 min) • Aprendizaje Guiado
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Diccionario Interactivo de Estudio IE MOVA
            </h2>
            <p className="text-indigo-100 text-sm max-w-2xl">
              Explora las palabras organizadas por categoría. Escucha la pronunciación en inglés, aprende la fonética y realiza pruebas rápidas de deletreo antes de jugar.
            </p>
          </div>

          {/* Progress Card */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 min-w-[220px] text-center space-y-1">
            <p className="text-xs text-indigo-100 font-bold">Palabras Exploradas:</p>
            <p className="text-2xl font-black text-amber-300">
              {exploredWordIds.length} <span className="text-xs text-indigo-100 font-normal">/ {WORD_BANK.length}</span>
            </p>
            <div className="w-full bg-indigo-800 rounded-full h-2 overflow-hidden mt-2">
              <div
                className="bg-amber-300 h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (exploredWordIds.length / 15) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-indigo-500/50">
          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-indigo-300 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Buscar palabra en inglés o español..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-indigo-700/80 border border-indigo-400/50 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-indigo-200 focus:outline-none focus:border-white font-medium"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-white text-indigo-700 shadow-md'
                  : 'bg-indigo-700/70 text-indigo-100 hover:bg-indigo-500'
              }`}
            >
              Todas ({WORD_BANK.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = WORD_BANK.filter(w => w.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-white text-indigo-700 shadow-md'
                      : 'bg-indigo-700/70 text-indigo-100 hover:bg-indigo-500'
                  }`}
                >
                  {cat.nameEs} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Word Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWords.map((word) => {
          const isExplored = exploredWordIds.includes(word.id);
          const isPracticing = activePracticeWordId === word.id;

          return (
            <div
              key={word.id}
              className={`bg-white rounded-3xl p-6 border transition-all duration-300 hover:border-indigo-500 shadow-lg space-y-4 relative flex flex-col justify-between ${
                isExplored ? 'border-emerald-300' : 'border-slate-200'
              }`}
            >
              {/* Top Meta Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100 uppercase tracking-wider text-[10px]">
                    {word.category}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        word.difficulty === 'easy'
                          ? 'bg-emerald-100 text-emerald-800'
                          : word.difficulty === 'medium'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {word.difficulty === 'easy' ? 'Fácil' : word.difficulty === 'medium' ? 'Medio' : 'Difícil'}
                    </span>

                    {isExplored && (
                      <span className="text-emerald-700 font-extrabold flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Visto
                      </span>
                    )}
                  </div>
                </div>

                {/* Word Display & Translation */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-black text-slate-800 tracking-wide">{word.word}</h3>
                    <span className="text-xs text-amber-900 font-mono bg-amber-100 px-2 py-0.5 rounded border border-amber-200 font-bold">
                      [{word.phonetics}]
                    </span>
                  </div>
                  <p className="text-base font-bold text-indigo-900 mt-1">
                    {word.translation}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 italic font-serif">
                    "{word.clue}"
                  </p>
                </div>
              </div>

              {/* Audio Controls */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSpeak(word)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs transition-colors shadow-sm"
                  >
                    <Volume2 className="w-4 h-4" /> Pronunciación
                  </button>

                  <button
                    onClick={() => handleSpelling(word)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors border border-slate-200"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Deletreo TTS
                  </button>
                </div>

                {/* Interactive Practice Mini Widget */}
                {isPracticing ? (
                  <div className="bg-indigo-50 p-3 rounded-2xl border border-indigo-200 space-y-2 animate-fade-in">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-indigo-900 font-extrabold">Escribe en inglés:</span>
                      <button
                        onClick={() => {
                          setActivePracticeWordId(null);
                          setPracticeInput('');
                          setPracticeSuccess(null);
                        }}
                        className="text-slate-500 hover:text-slate-800 text-[10px] font-bold"
                      >
                        Cerrar
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Escribe la palabra..."
                        value={practiceInput}
                        onChange={(e) => {
                          setPracticeInput(e.target.value);
                          setPracticeSuccess(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleTestPractice(word);
                        }}
                        className="w-full bg-white border border-indigo-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-mono font-bold uppercase focus:outline-none focus:border-indigo-600"
                      />
                      <button
                        onClick={() => handleTestPractice(word)}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs px-3 py-1.5 rounded-lg shadow-sm"
                      >
                        Probar
                      </button>
                    </div>

                    {practiceSuccess === true && (
                      <p className="text-[11px] text-emerald-800 font-black flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> ¡Correcto! (+20 XP)
                      </p>
                    )}
                    {practiceSuccess === false && (
                      <p className="text-[11px] text-rose-700 font-bold">
                        Incorrecto. Pista: {word.word.length} letras.
                      </p>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setActivePracticeWordId(word.id);
                      setPracticeInput('');
                      setPracticeSuccess(null);
                    }}
                    className="w-full py-1.5 text-xs font-extrabold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors border border-indigo-200 flex items-center justify-center gap-1.5"
                  >
                    <Keyboard className="w-3.5 h-3.5 text-indigo-600" /> Probar Deletreo Rápido
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next Phase Floating / Bottom Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-4 shadow-xl">
        <h3 className="text-xl font-black text-slate-800">¿Listo para poner a prueba tu talento?</h3>
        <p className="text-slate-600 text-xs max-w-xl mx-auto font-medium">
          Pasa a la Fase 3 de juego por niveles donde competirás en Vivo acumulando puntos (XP), rachas de aciertos y compitiendo en la tabla de posiciones de IE MOVA.
        </p>

        <button
          onClick={onNextPhase}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-8 py-3.5 rounded-2xl text-base shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-3 mx-auto"
        >
          <span>Ir a Fase 3: Juego por Niveles</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
