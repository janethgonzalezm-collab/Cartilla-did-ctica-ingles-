import { Badge } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'p1_complete',
    title: 'Speller Novato 🥉',
    description: 'Completaste la Fase 1 de calentamiento inicial en IE MOVA.',
    icon: 'Award',
    unlocked: false
  },
  {
    id: 'p2_explorer',
    title: 'Explorador del Vocabulario 📚',
    description: 'Exploraste y escuchaste la pronunciación de las categorías.',
    icon: 'BookOpen',
    unlocked: false
  },
  {
    id: 'streak_5',
    title: 'Rápido como el Viento ⚡',
    description: 'Alcanzaste una racha de 5 aciertos seguidos.',
    icon: 'Zap',
    unlocked: false
  },
  {
    id: 'streak_10',
    title: 'Speller Imparable 🔥',
    description: '¡Increíble! Lograste una racha de 10 aciertos impecables.',
    icon: 'Flame',
    unlocked: false
  },
  {
    id: 'high_accuracy',
    title: 'Puntería de Oro 🎯',
    description: 'Mantuviste una precisión de deletreo superior al 85%.',
    icon: 'Target',
    unlocked: false
  },
  {
    id: 'p3_master',
    title: 'Maestro de Niveles 👑',
    description: 'Avanzaste por los tres niveles de dificultad (Fácil, Medio, Difícil).',
    icon: 'Crown',
    unlocked: false
  },
  {
    id: 'boss_defeated',
    title: 'Campeón Boss Level 🏆',
    description: 'Superaste el reto contrarreloj final de la Fase 4.',
    icon: 'Trophy',
    unlocked: false
  }
];
