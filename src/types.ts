export type Difficulty = 'easy' | 'medium' | 'hard';

export type Category = 'colors' | 'animals' | 'school' | 'family' | 'verbs' | 'general';

export interface Word {
  id: string;
  word: string; // in English, e.g. "pencil"
  translation: string; // in Spanish, e.g. "lápiz"
  category: Category;
  difficulty: Difficulty;
  phonetics: string; // e.g. "PÉNSIL"
  clue: string; // Spanish hint
  icon: string; // lucide icon identifier or emoji
}

export type Phase = 1 | 2 | 3 | 4;

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name or emoji badge
  unlocked: boolean;
  unlockedAt?: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  group: string;
  xp: number;
  accuracy: number;
  streak: number;
  date: string;
}

export interface GameStats {
  xp: number;
  streak: number;
  maxStreak: number;
  correctCount: number;
  totalAttempts: number;
  hearts: number;
  maxHearts: number;
  hintsLeft: number;
  wordsMastered: string[];
  bossDefeated: boolean;
}

export interface CategoryInfo {
  id: Category;
  nameEs: string;
  nameEn: string;
  icon: string;
  color: string;
  description: string;
}

export interface AICallMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  audioBase64?: string | null;
}
