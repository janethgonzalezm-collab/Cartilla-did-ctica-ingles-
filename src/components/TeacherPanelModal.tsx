import React from 'react';
import { Phase, GameStats } from '../types';
import { WORD_BANK } from '../data/words';
import { 
  X, 
  Settings, 
  GraduationCap, 
  Sparkles, 
  Heart, 
  RotateCcw, 
  Layers, 
  CheckCircle2, 
  BookOpen,
  Maximize2
} from 'lucide-react';

interface TeacherPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhase: Phase;
  onSelectPhase: (phase: Phase) => void;
  stats: GameStats;
  onAddXP: (amount: number) => void;
  onResetGame: () => void;
}

export const TeacherPanelModal: React.FC<TeacherPanelModalProps> = ({
  isOpen,
  onClose,
  currentPhase,
  onSelectPhase,
  stats,
  onAddXP,
  onResetGame
}) => {
  if (!isOpen) return null;

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Panel de Control del Docente</h3>
              <p className="text-xs text-emerald-400 font-medium">Profe Jose Jorge Muñoz • IE MOVA</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Phase Jump Controls */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-400" /> Salto Rápido de Fase (120 Minutos):
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { num: 1 as Phase, name: 'Fase 1: Calentamiento', time: '15m' },
              { num: 2 as Phase, name: 'Fase 2: Guiado', time: '30m' },
              { num: 3 as Phase, name: 'Fase 3: Juego', time: '50m' },
              { num: 4 as Phase, name: 'Fase 4: Cierre', time: '25m' },
            ].map((p) => (
              <button
                key={p.num}
                onClick={() => {
                  onSelectPhase(p.num);
                  onClose();
                }}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-left space-y-1 ${
                  currentPhase === p.num
                    ? 'bg-indigo-600 text-white border-indigo-400'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>Fase {p.num}</span>
                  <span className="text-[10px] opacity-75">{p.time}</span>
                </div>
                <p className="text-[11px] font-normal truncate">{p.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Teacher Action Tools */}
        <div className="space-y-3 border-t border-slate-800 pt-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> Herramientas para el Aula:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => onAddXP(100)}
              className="p-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 rounded-xl text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span>+100 XP Bonificación por Participación</span>
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              onClick={handleToggleFullscreen}
              className="p-3 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-xl text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span>Modo Proyector / Pantalla Completa</span>
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dataset Summary */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
          <div className="flex items-center justify-between font-bold text-slate-200">
            <span>Banco de Vocabulario Cargado:</span>
            <span className="text-emerald-400">{WORD_BANK.length} Palabras</span>
          </div>
          <p>
            Incluye pronunciación fonética simplificada, audio en inglés nativo mediante Web Speech API y traducción al español adaptada para grado sexto.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={() => {
              if (window.confirm('¿Reiniciar todo el progreso de la sesión?')) {
                onResetGame();
                onClose();
              }
            }}
            className="text-rose-400 hover:text-rose-300 text-xs font-bold flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Sesión
          </button>

          <button
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-bold"
          >
            Listo / Volver a la Clase
          </button>
        </div>
      </div>
    </div>
  );
};
