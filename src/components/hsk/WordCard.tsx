import { Word } from '../../types/hsk';
import { Volume2, CheckCircle2, Circle } from 'lucide-react';
import { playText } from '../../lib/audio';
import { motion } from 'motion/react';

interface WordCardProps {
  word: Word;
  isLearned: boolean;
  onToggleLearned: () => void;
  key?: string | number;
}

export const WordCard = ({ word, isLearned, onToggleLearned }: WordCardProps) => {
  return (
    <motion.div 
      layout
      whileHover={{ y: -5 }}
      className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-8">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <h3 className="text-5xl font-black text-slate-900 leading-none tracking-tighter">{word.hanzi}</h3>
            <button 
              onClick={() => playText(word.hanzi)}
              className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all active:scale-95 shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
          <p className="text-lg font-bold text-indigo-500 font-mono tracking-widest uppercase">{word.pinyin}</p>
        </div>
        <button 
          onClick={onToggleLearned}
          className={`p-4 rounded-3xl transition-all duration-300 ${
            isLearned 
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
              : 'bg-slate-50 text-slate-300 hover:text-slate-500 hover:bg-slate-100'
          }`}
        >
          {isLearned ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
          <span className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] block mb-2">English</span>
          <p className="text-slate-700 font-bold tracking-tight">{word.english}</p>
        </div>
        <div className="p-4 bg-indigo-50/30 rounded-2xl border border-indigo-100/50">
          <span className="text-[10px] uppercase font-black text-indigo-400 tracking-[0.2em] block mb-2 font-burmese">Burmese</span>
          <p className="text-slate-900 font-black tracking-tight font-burmese">{word.burmese}</p>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-50 relative">
        <span className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] block mb-4">Contextual Usage</span>
        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <p className="text-xl font-bold tracking-tight">{word.example.hanzi}</p>
            <button 
              onClick={() => playText(word.example.hanzi)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-indigo-300 font-mono italic mb-3 opacity-80">{word.example.pinyin}</p>
          <p className="text-sm text-slate-300 mb-2 leading-relaxed">{word.example.english}</p>
          <p className="text-sm font-bold text-white font-burmese leading-relaxed border-l-2 border-indigo-500 pl-3">{word.example.burmese}</p>
        </div>
      </div>
    </motion.div>
  );
};
