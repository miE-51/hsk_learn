import { useState, useEffect } from 'react';
import { UserProgress, HSKLevel } from '../types/hsk';

const STORAGE_KEY = 'hsk_myanmar_progress';

const DEFAULT_PROGRESS: UserProgress = {
  learnedWords: [],
  levelProgress: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  dailyStreaks: 0,
  lastActive: new Date().toISOString()
};

export const useProgress = () => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_PROGRESS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const markAsLearned = (wordId: string, level: HSKLevel, totalInLevel: number) => {
    setProgress(prev => {
      if (prev.learnedWords.includes(wordId)) return prev;
      
      const newLearned = [...prev.learnedWords, wordId];
      const levelWords = newLearned.filter(id => id.startsWith(`${level}-`));
      const percentage = Math.min(Math.round((levelWords.length / totalInLevel) * 100), 100);

      return {
        ...prev,
        learnedWords: newLearned,
        levelProgress: {
          ...prev.levelProgress,
          [level]: percentage
        }
      };
    });
  };

  const isLearned = (wordId: string) => progress.learnedWords.includes(wordId);

  return { progress, markAsLearned, isLearned };
};
