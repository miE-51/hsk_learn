import { motion } from 'motion/react';
import { ChevronRight, Target, BarChart2 } from 'lucide-react';
import { LevelInfo } from '../../types/hsk';

interface LevelCardProps {
  info: LevelInfo;
  progress: number;
  onClick: () => void;
}

export const LevelCard = ({ info, progress, onClick }: LevelCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3, ease: 'easeOut' } }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative overflow-hidden group cursor-pointer h-full"
    >
      <div className={`p-8 rounded-[3rem] bg-gradient-to-br ${info.color} text-white shadow-2xl shadow-indigo-500/10 h-full flex flex-col`}>
        <div className="flex justify-between items-start mb-10">
          <div>
            <h3 className="text-4xl font-extrabold font-sans tracking-tight mb-1">Level {info.level}</h3>
            <div className="inline-flex px-3 py-1 bg-white/20 rounded-full backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{info.difficulty}</p>
            </div>
          </div>
          <div className="p-4 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.1)] rounded-2xl text-slate-900">
            <Target className="w-6 h-6 text-indigo-600" />
          </div>
        </div>

        <div className="space-y-6 mt-auto">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-3xl font-black">{info.wordCount}</p>
              <p className="text-[10px] opacity-70 uppercase font-black tracking-widest">Vocabulary</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-black">{progress}%</p>
              <p className="text-[10px] opacity-70 uppercase font-black tracking-widest">Mastery</p>
            </div>
          </div>

          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden p-0.5 border border-white/10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            />
          </div>

          <button className="w-full mt-2 py-4 bg-white text-indigo-600 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:bg-slate-50 hover:shadow-lg active:scale-[0.98]">
            Continue Journey
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Decorative background element */}
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-[80px] group-hover:bg-white/20 transition-all duration-700" />
      </div>
    </motion.div>
  );
};
