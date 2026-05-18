export type HSKLevel = 1 | 2 | 3 | 4 | 5;

export interface Example {
  hanzi: string;
  pinyin: string;
  english: string;
  burmese: string;
}

export interface Word {
  id: string;
  hanzi: string;
  pinyin: string;
  english: string;
  burmese: string;
  partOfSpeech: string;
  level: HSKLevel;
  example: Example;
  audio?: string;
  category?: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  titleBurmese: string;
  explanation: string;
  explanationBurmese: string;
  examples: Example[];
  level: HSKLevel;
}

export interface LevelInfo {
  level: HSKLevel;
  wordCount: number;
  color: string;
  description: string;
  difficulty: 'Beginner' | 'Elementary' | 'Intermediate' | 'Upper-Intermediate' | 'Advanced';
}

export interface UserProgress {
  learnedWords: string[]; 
  levelProgress: Record<HSKLevel, number>;
  dailyStreaks: number;
  lastActive: string;
}
