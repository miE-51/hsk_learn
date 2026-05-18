import { LevelInfo, HSKLevel, Word } from '../types/hsk';

// Data manifests
import hsk1Full from './hsk1/full.json';
import hsk2Part1 from './hsk2/part1.json';
import hsk3Part1 from './hsk3/part1.json';
import hsk4Part1 from './hsk4/part1.json';
import hsk4Part2 from './hsk4/part2.json';
import hsk4Part3 from './hsk4/part3.json';
import hsk5Part1 from './hsk5/part1.json';
import hsk5Part2 from './hsk5/part2.json';
import hsk5Part3 from './hsk5/part3.json';
import hsk5Part4 from './hsk5/part4.json';
import hsk5Part5 from './hsk5/part5.json';
import hsk5Part6 from './hsk5/part6.json';
import hsk5Part7 from './hsk5/part7.json';

export const LEVEL_INFO: Record<HSKLevel, LevelInfo> = {
  1: {
    level: 1,
    wordCount: 150,
    color: 'from-blue-500 to-blue-600',
    description: 'Master basic phrases and simple sentences.',
    difficulty: 'Beginner'
  },
  2: {
    level: 2,
    wordCount: 300,
    color: 'from-green-500 to-green-600',
    description: 'Handle daily life tasks and simple exchanges.',
    difficulty: 'Elementary'
  },
  3: {
    level: 3,
    wordCount: 600,
    color: 'from-yellow-500 to-yellow-600',
    description: 'Communicate comfortably in mostly standard situations.',
    difficulty: 'Intermediate'
  },
  4: {
    level: 4,
    wordCount: 1200,
    color: 'from-orange-500 to-orange-600',
    description: 'Discuss a wide range of topics and converse fluently.',
    difficulty: 'Upper-Intermediate'
  },
  5: {
    level: 5,
    wordCount: 2500,
    color: 'from-red-500 to-red-600',
    description: 'Read newspapers and watch films with ease.',
    difficulty: 'Advanced'
  }
};

// Pre-compute words by level for O(1) level access
const WORDS_BY_LEVEL: Record<HSKLevel, Word[]> = {
  1: hsk1Full as unknown as Word[],
  2: hsk2Part1 as unknown as Word[],
  3: hsk3Part1 as unknown as Word[],
  4: [
    ...(hsk4Part1 as unknown as Word[]),
    ...(hsk4Part2 as unknown as Word[]),
    ...(hsk4Part3 as unknown as Word[]),
  ],
  5: [
    ...(hsk5Part1 as unknown as Word[]),
    ...(hsk5Part2 as unknown as Word[]),
    ...(hsk5Part3 as unknown as Word[]),
    ...(hsk5Part4 as unknown as Word[]),
    ...(hsk5Part5 as unknown as Word[]),
    ...(hsk5Part6 as unknown as Word[]),
    ...(hsk5Part7 as unknown as Word[]),
  ],
};

export const ALL_WORDS: Word[] = Object.values(WORDS_BY_LEVEL).flat();

export const getWordsByLevel = (level: HSKLevel) => WORDS_BY_LEVEL[level] || [];
